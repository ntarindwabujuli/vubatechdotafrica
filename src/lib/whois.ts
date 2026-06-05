export type DomainStatus = "available" | "taken" | "unknown";

export type DomainResult = {
  domain: string;
  status: DomainStatus;
  raw: unknown;
};

/** Common second-level .rw TLDs offered by RICTA. */
export const RW_TLDS = ["rw", "co.rw", "org.rw", "net.rw", "ac.rw", "gov.rw"] as const;

/** Normalize user input into a registrable domain (defaults to .rw). */
export function normalizeDomain(input: string): string {
  let d = input.trim().toLowerCase();
  d = d.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  if (!d) return "";
  if (!/\.rw$/.test(d)) {
    d = d.replace(/\.[a-z.]+$/, ""); // drop a non-rw tld if present
    d = `${d}.rw`;
  }
  return d;
}

/** Split a domain into its label and TLD, e.g. "scriptylabs.co.rw" -> ["scriptylabs", "co.rw"]. */
export function splitDomain(domain: string): { label: string; tld: string } {
  const tld = RW_TLDS.find((t) => domain.endsWith(`.${t}`)) ?? "rw";
  const label = domain.slice(0, domain.length - tld.length - 1);
  return { label, tld };
}

/**
 * Does the registry payload contain an actual whois record?
 *
 * The rule (per the RICTA whois behaviour): if the API returns data about the
 * domain it is already registered → TAKEN. An empty / "no match" response means
 * the name is free → AVAILABLE.
 */
function hasRecord(data: unknown, text: string): boolean {
  const t = text.trim();
  if (t === "") return false;
  // Explicit "not found" style messages mean it's free.
  if (/no\s*match|not\s*found|no\s*results?|no\s*record|not\s*registered|is\s*available/i.test(t)) {
    return false;
  }
  if (data === null || data === undefined) return false;

  if (Array.isArray(data)) return data.length > 0;

  if (typeof data === "object") {
    const obj = data as Record<string, any>;
    // Look at common result containers first.
    for (const key of ["results", "data", "domains", "records", "items", "result", "rows"]) {
      const val = obj[key];
      if (Array.isArray(val)) return val.length > 0;
      if (val && typeof val === "object") return Object.keys(val).length > 0;
    }
    // Some APIs return a flag.
    if (obj.available === true || obj.isAvailable === true) return false;
    if (obj.available === false || obj.isAvailable === false) return true;
    return Object.keys(obj).length > 0;
  }

  // Non-empty primitive string => treat as a record.
  return t.length > 0;
}

/** Query the RICTA whois API (proxied through Vite at /ricta in dev). */
export async function checkDomain(domain: string): Promise<DomainResult> {
  const url = `/ricta/resource?keyword=${encodeURIComponent(domain)}&type=domains&bth=true`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  let res: Response;
  let body = "";
  try {
    res = await fetch(url, { headers: { Accept: "application/json" }, signal: controller.signal });
    body = await res.text();
  } catch (e) {
    if ((e as Error).name === "AbortError") throw new Error("The registry took too long to respond.");
    throw new Error("Couldn't reach the registry.");
  } finally {
    clearTimeout(timer);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(body);
  } catch {
    raw = body;
  }

  // A 404 from the registry means no record exists → available.
  if (res.status === 404) return { domain, status: "available", raw };

  // Any other non-OK status is a genuine error.
  if (!res.ok) throw new Error(`Registry error (HTTP ${res.status}).`);

  // If we got back an HTML page the proxy isn't reaching the JSON API — don't
  // guess availability from a web shell.
  const trimmed = body.trim().toLowerCase();
  if (trimmed.startsWith("<!doctype") || trimmed.startsWith("<html")) {
    return { domain, status: "unknown", raw };
  }

  return { domain, status: hasRecord(raw, body) ? "taken" : "available", raw };
}
