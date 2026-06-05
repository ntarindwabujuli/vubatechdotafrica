import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, AnalyticsUpIcon, Target01Icon, Idea01Icon } from "@hugeicons/core-free-icons";
import getInTouchImage from "../assets/images/getInTouch.png";
import Reveal from "./Reveal";

const points = [
  { icon: Target01Icon, text: "Deep understanding of your target audience" },
  { icon: AnalyticsUpIcon, text: "Data-driven insights that drive growth" },
  { icon: Idea01Icon, text: "Smart decisions from emerging trends" },
];

const GetInTouch = () => {
  return (
    <section className="bg-brand-radial py-24">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center gap-12 lg:flex-row lg:gap-16">
        {/* Image — left */}
        <Reveal className="w-full lg:w-1/2" direction="right">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-tr from-brand/25 via-brand-light/20 to-transparent blur-2xl" />
            <img
              className="w-full rounded-[22px] object-cover shadow-soft ring-1 ring-slate-100"
              src={getInTouchImage}
              alt="VubaTech customer insights"
            />
          </div>
        </Reveal>

        {/* Text — right */}
        <Reveal className="w-full lg:w-1/2" direction="left" delay={120}>
          <span className="eyebrow">At VubaTech</span>
          <h2 className="mt-4 text-[32px] font-semibold leading-tight tracking-tight text-ink sm:text-[44px]">
            We understand your customers and their evolving needs
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Success in today’s competitive landscape requires more than great products — it
            demands a comprehensive understanding of your audience. We decipher customer
            behavior, preferences and pain points to deliver invaluable insights that drive
            business growth.
          </p>

          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-ink">
                <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                  <HugeiconsIcon icon={p.icon} size={18} />
                </span>
                <span className="text-sm font-medium">{p.text}</span>
              </li>
            ))}
          </ul>

          <Link to="/contactUs" className="btn-primary mt-8">
            Get in touch
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default GetInTouch;
