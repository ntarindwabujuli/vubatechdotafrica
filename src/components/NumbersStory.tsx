import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const stats = [
  { to: 200, suffix: "+", label: "Projects delivered", hint: "Across Africa, Asia & the USA" },
  { to: 460, suffix: "+", label: "Active customers", hint: "Banks, telcos & enterprises" },
  { to: 99.99, decimals: 2, suffix: "%", label: "Customer satisfaction", hint: "Long-term partnerships" },
];

const NumbersStory = () => {
  return (
    <section className="bg-ink py-24 text-white">
      <div className="mx-auto grid w-[92%] max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Left — headline */}
        <Reveal direction="right">
          <span className="eyebrow text-brand-light">By the numbers</span>
          <h2 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-tight sm:text-[56px]">
            Numbers are telling our story
          </h2>
          <p className="mt-6 max-w-sm text-slate-400">
            We don’t just promise results — we measure them. Here’s the impact we’ve
            delivered for the organizations that trust us.
          </p>
          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 text-brand-light transition-colors hover:text-white"
          >
            See our projects
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} />
          </Link>
        </Reveal>

        {/* Right — editorial stat rows */}
        <div>
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 110}>
              <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-t border-white/10 py-6 first:border-t-0 sm:gap-x-6 sm:py-8">
                <div className="w-[120px] shrink-0 bg-gradient-to-r from-white to-brand-light bg-clip-text font-bold leading-none text-transparent text-[clamp(36px,10vw,72px)] tracking-tight sm:w-[190px]">
                  <CountUp to={stat.to} decimals={stat.decimals ?? 0} suffix={stat.suffix} />
                </div>
                <div className="pb-1">
                  <p className="text-base font-semibold text-white sm:text-xl">{stat.label}</p>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.hint}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumbersStory;
