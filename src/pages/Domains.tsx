import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  CheckmarkCircle02Icon,
  CancelCircleIcon,
  HelpCircleIcon,
  Loading03Icon,
  Globe02Icon,
  ArrowRight01Icon,
  Alert02Icon,
} from "@hugeicons/core-free-icons";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import heroBg from "@/assets/images/home-hero.png";
import {
  checkDomain,
  normalizeDomain,
  splitDomain,
  RW_TLDS,
  type DomainResult,
} from "@/lib/whois";

const REGISTER_URL = "https://domains.vubatech.rw";

const statusMeta = {
  available: { icon: CheckmarkCircle02Icon, label: "Available", classes: "text-emerald-600 bg-emerald-50 ring-emerald-200" },
  taken: { icon: CancelCircleIcon, label: "Taken", classes: "text-rose-600 bg-rose-50 ring-rose-200" },
  unknown: { icon: HelpCircleIcon, label: "Unknown", classes: "text-slate-500 bg-slate-50 ring-slate-200" },
} as const;

const Domains = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<DomainResult[]>([]);
  const [searched, setSearched] = useState<string | null>(null);
  const [rawOpen, setRawOpen] = useState(false);

  const runSearch = async (value: string) => {
    const primary = normalizeDomain(value);
    if (!primary) return;
    const { label } = splitDomain(primary);

    // Query the primary domain first, then the other .rw TLD variants.
    const domains = [primary, ...RW_TLDS.map((t) => `${label}.${t}`).filter((d) => d !== primary)];

    setLoading(true);
    setError(null);
    setResults([]);
    setSearched(primary);

    try {
      const settled = await Promise.allSettled(domains.map((d) => checkDomain(d)));
      const ok = settled
        .map((s, i) =>
          s.status === "fulfilled" ? s.value : ({ domain: domains[i], status: "unknown", raw: (s.reason as Error)?.message } as DomainResult)
        );
      setResults(ok);
      if (settled.every((s) => s.status === "rejected")) {
        setError("Couldn't reach the registry. Please try again.");
      }
    } catch (e) {
      setError((e as Error).message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  const examples = ["scriptylabs.rw", "vubatech.rw", "mycompany.co.rw"];
  const primaryResult = results.find((r) => r.domain === searched);

  return (
    <div className="DomainsPage">
      <NavBar />
      <PageHero
        title="Find your .rw domain"
        image={heroBg}
        eyebrow="Domains"
        subtitle="Search availability across .rw, .co.rw, .org.rw and more — powered by RICTA."
      />

      {/* Search */}
      <section className="relative -mt-10 px-6">
        <Reveal className="mx-auto max-w-3xl">
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-soft sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <HugeiconsIcon icon={Globe02Icon} size={22} className="text-brand" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a name, e.g. scriptylabs"
                className="w-full bg-transparent py-3 text-lg outline-none placeholder:text-slate-400"
                autoFocus
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-70 sm:w-auto">
              {loading ? (
                <HugeiconsIcon icon={Loading03Icon} size={20} className="animate-spin" />
              ) : (
                <HugeiconsIcon icon={Search01Icon} size={20} />
              )}
              {loading ? "Searching" : "Search"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 px-1">
            <span className="text-sm text-slate-400">Try:</span>
            {examples.map((ex) => (
              <button
                key={ex}
                onClick={() => {
                  setQuery(ex);
                  runSearch(ex);
                }}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 transition hover:border-brand hover:text-brand"
              >
                {ex}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Results */}
      <section className="mx-auto my-14 min-h-[180px] w-[92%] max-w-3xl px-1">
        {error && (
          <div className="flex items-center gap-3 rounded-2xl border border-rose-100 bg-rose-50 p-5 text-rose-700">
            <HugeiconsIcon icon={Alert02Icon} size={22} />
            <span>{error}</span>
          </div>
        )}

        {!error && results.length > 0 && (
          <>
            <p className="mb-4 text-sm text-slate-500">
              Results for <span className="font-semibold text-ink">{searched}</span>
            </p>
            <div className="space-y-3">
              {results.map((r, i) => {
                const meta = statusMeta[r.status];
                const isPrimary = r.domain === searched;
                return (
                  <Reveal key={r.domain} delay={i * 60}>
                    <div
                      className={[
                        "flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-5 shadow-sm transition-all",
                        isPrimary ? "border-brand/40 ring-1 ring-brand/20" : "border-slate-100 hover:shadow-card",
                      ].join(" ")}
                    >
                      <div className="flex items-center gap-3">
                        <HugeiconsIcon icon={meta.icon} size={26} className={meta.classes.split(" ")[0]} />
                        <span className="text-lg font-semibold text-ink">{r.domain}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${meta.classes}`}>
                          {meta.label}
                        </span>
                        {r.status === "available" && (
                          <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2 text-sm">
                            Register
                            <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Raw response (transparency / debugging) */}
            {primaryResult && (
              <div className="mt-6">
                <button
                  onClick={() => setRawOpen((v) => !v)}
                  className="text-sm font-medium text-slate-400 underline-offset-2 hover:text-brand hover:underline"
                >
                  {rawOpen ? "Hide" : "Show"} raw registry response
                </button>
                {rawOpen && (
                  <pre className="mt-3 max-h-72 overflow-auto rounded-xl bg-ink p-4 text-xs leading-relaxed text-slate-300">
                    {typeof primaryResult.raw === "string"
                      ? primaryResult.raw
                      : JSON.stringify(primaryResult.raw, null, 2)}
                  </pre>
                )}
              </div>
            )}
          </>
        )}

        {!error && !loading && results.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-10 text-center text-slate-400">
            <HugeiconsIcon icon={Search01Icon} size={32} className="mx-auto mb-3 text-slate-300" />
            Search a name above to check .rw availability.
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Domains;
