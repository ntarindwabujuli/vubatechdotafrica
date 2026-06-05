import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { NewTwitterIcon, Facebook01Icon, InstagramIcon, Linkedin01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import "./styles.css";
import footerLogo from "../assets/vubatech.png";

const columns = [
  {
    title: "Company",
    items: ["About", "Partners", "Training", "Services"],
  },
  {
    title: "Help",
    items: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  {
    title: "Solutions",
    items: ["Microsoft Solutions", "Leasing", "Maintenance", "Outsourcing"],
  },
];

const socials = [
  { label: "X", href: "https://x.com/Vubatech", icon: NewTwitterIcon },
  { label: "Facebook", href: "https://www.facebook.com/www.vuba.mw/", icon: Facebook01Icon },
  { label: "Instagram", href: "https://instagram.com/vubatechnologyltd", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com/company/vuba-technology-ltd/", icon: Linkedin01Icon },
];

const Footer = () => {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto grid w-[92%] max-w-6xl gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        {/* Brand + about */}
        <div>
          <img src={footerLogo} alt="VubaTech" className="h-10 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            VUBA Technologies is a diversified, competitive and professional
            service-oriented organization serving prospective clients in ICT — in
            particular application development, network design, consultancy,
            integration and network security.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:ring-brand"
              >
                <HugeiconsIcon icon={s.icon} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.items.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 transition-colors hover:text-brand-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Vuba Technologies Ltd. All rights reserved.
          </p>
          <Link
            to="/contactUs"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-deep px-7 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
          >
            Contact Us
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
