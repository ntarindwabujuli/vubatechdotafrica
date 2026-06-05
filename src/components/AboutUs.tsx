import aboutImage from "../assets/images/about-1.png";
import Reveal from "./Reveal";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkBadge01Icon } from "@hugeicons/core-free-icons";

const highlights = [
  "System Integration",
  "Software",
  "Network Security",
  "Consultancy",
];

const AboutUs = () => {
  return (
    <section className="relative overflow-hidden bg-brand-radial py-24">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center gap-12 lg:flex-row lg:gap-16">
        {/* Image — left */}
        <Reveal className="w-full lg:w-1/2" direction="right">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-tr from-brand/25 via-brand-light/20 to-transparent blur-2xl" />
            <img
              className="w-full rounded-[22px] object-cover shadow-soft ring-1 ring-slate-100"
              src={aboutImage}
              alt="VubaTech data center"
            />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-white p-5 shadow-soft ring-1 ring-slate-100 sm:block">
              <p className="text-3xl font-bold text-gradient-brand">15+</p>
              <p className="text-xs font-medium text-slate-500">Years of expertise</p>
            </div>
          </div>
        </Reveal>

        {/* Text — right */}
        <Reveal className="w-full lg:w-1/2" direction="left" delay={120}>
          <span className="eyebrow">Who we are</span>
          <h2 className="mt-4 text-[34px] font-semibold leading-tight tracking-tight text-ink sm:text-[46px]">
            Welcome to VubaTech
          </h2>
          <p className="mt-5 text-lg font-light text-slate-500">
            We are a premier IT service provider specializing in cutting-edge solutions
            tailored to the unique needs of businesses worldwide.
          </p>
          <p className="mt-5 leading-relaxed text-slate-600">
            Vuba Technologies Limited is a leading multi-product, multi-division system
            integration &amp; software company operating across Africa, Asia and the USA.
            With offices in Bangladesh, the USA, Sri Lanka, Rwanda &amp; Malawi, we are
            expanding into DRC, Burundi and Zambia.
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-3">
            {highlights.map((tag) => (
              <li key={tag} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <HugeiconsIcon icon={CheckmarkBadge01Icon} size={20} className="shrink-0 text-brand" />
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutUs;
