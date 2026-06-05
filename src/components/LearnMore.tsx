import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, Calendar03Icon, CheckmarkBadge01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";

const steps = [
  {
    no: "01",
    icon: QuoteUpIcon,
    title: "Get a Quote",
    text: "Discover competitive pricing and tailored solutions for your project, empowering you to make informed decisions and achieve your goals.",
  },
  {
    no: "02",
    icon: Calendar03Icon,
    title: "Book an Appointment",
    text: "Seamlessly schedule a convenient time slot, allowing our experts to provide personalized guidance and support for your specific needs.",
  },
  {
    no: "03",
    icon: CheckmarkBadge01Icon,
    title: "Get your Service Done",
    text: "Experience hassle-free, reliable service delivery as our dedicated team efficiently handles your project from start to finish.",
  },
];

const LearnMore = () => {
  return (
    <section className="my-28">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-col gap-14 lg:flex-row lg:gap-20">
        <Reveal className="lg:w-1/2 lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-4 max-w-md text-[38px] sm:text-[52px] font-extrabold leading-[1.08] tracking-tight text-ink">
            We follow a clear process to help you out.
          </h2>
          <p className="mt-6 max-w-md font-medium text-slate-500">
            We believe in a structured approach to meet your needs. Our meticulous
            process ensures a comprehensive understanding of your requirements,
            allowing us to deliver tailored solutions that exceed your
            expectations.
          </p>
          <Link to="/contactUs" className="btn-primary mt-8">
            Learn more
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          </Link>
        </Reveal>

        <div className="relative lg:w-1/2">
          {/* connecting line */}
          <div className="absolute left-7 top-4 bottom-4 hidden w-px bg-gradient-to-b from-brand via-brand/40 to-transparent sm:block" />
          <div className="space-y-8">
            {steps.map((step, i) => (
              <Reveal key={step.no} delay={i * 110}>
                <div className="flex gap-5">
                  <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow">
                    <HugeiconsIcon icon={step.icon} size={26} />
                  </div>
                  <div className="card flex-1 p-6">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold tracking-widest text-brand">{step.no}</span>
                      <h3 className="text-[22px] font-bold text-ink">{step.title}</h3>
                    </div>
                    <p className="mt-2 leading-relaxed text-slate-500">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnMore;
