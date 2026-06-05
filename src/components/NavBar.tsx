import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import "./styles.css";
import navLogo from "../assets/vubatech.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Experts", to: "/expertize" },
  { label: "Partners", to: "/partners" },
  { label: "Solutions", to: "/solutions" },
  { label: "CSR", to: "/csr" },
  { label: "Domains", to: "/domains" },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "relative font-medium transition-colors duration-300 py-1",
      "after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent",
      "after:transition-all after:duration-300",
      isActive
        ? "text-white after:w-full"
        : "text-white/80 hover:text-white after:w-0 hover:after:w-full",
    ].join(" ");

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-brand/90 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.4)]"
          : "bg-brand",
      ].join(" ")}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <NavLink to="/" className="flex items-center shrink-0">
          <img
            src={navLogo}
            alt="VubaTech Logo"
            className="h-11 md:h-12 transition-transform duration-300 hover:scale-105"
          />
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6 font-poppins">
          <ul className="flex items-center gap-5 text-[15px]">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass} end={link.to === "/"}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink
            to="/contactUs"
            className="ml-2 inline-flex items-center gap-2 rounded-full px-6 py-2.5 bg-white text-brand font-semibold text-sm shadow-sm transition-all duration-300 hover:bg-accent hover:text-ink hover:-translate-y-0.5"
          >
            <HugeiconsIcon icon={Mail01Icon} size={16} />
            Contact Us
          </NavLink>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="xl:hidden text-white p-2 -mr-2 focus:outline-none"
          onClick={() => setIsOpen((v) => !v)}
        >
          <svg className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            {isOpen ? (
              <path fillRule="evenodd" clipRule="evenodd" d="M6.225 4.811 4.811 6.225 10.586 12l-5.775 5.775 1.414 1.414L12 13.414l5.775 5.775 1.414-1.414L13.414 12l5.775-5.775-1.414-1.414L12 10.586 6.225 4.811Z" />
            ) : (
              <path fillRule="evenodd" clipRule="evenodd" d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={[
          "xl:hidden overflow-hidden transition-all duration-300 ease-out bg-brand/95 backdrop-blur-xl",
          isOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <ul className="px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  [
                    "block rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                    isActive ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10 hover:text-white",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <NavLink
              to="/contactUs"
              onClick={() => setIsOpen(false)}
              className="block text-center rounded-full px-6 py-3 bg-white text-brand font-semibold hover:bg-accent hover:text-ink transition-colors"
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
    </motion.header>
  );
};

export default NavBar;
