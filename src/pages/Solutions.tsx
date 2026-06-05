import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

import endPointsBg from "../assets/images/Solutions/s960_Data-Center_GovUK 1 (1).png";
import image4 from "../assets/images/Solutions/CISCO.png";
import image5 from "../assets/images/Solutions/image (4).png";
import image6 from "../assets/images/Solutions/image (5).png";
import image7 from "../assets/images/Solutions/image (6).png";
import image11 from "../assets/images/Solutions/mac.png";
import vmWare from "../assets/images/Solutions/vmw.png";

type Solution = { id: number; title: string; image: string; description: string };

const atmAndBankingSolutions: Solution[] = [
  {
    id: 1,
    title: "Cisco Security Solutions",
    image: image4,
    description:
      "Today’s technology trends like mobility, cloud, and the Internet of Things are multiplying the points of infiltration into your network — and attackers are getting more sophisticated.",
  },
  {
    id: 2,
    title: "POS Machines",
    image: image5,
    description:
      "We offer a comprehensive suite of banking software and digital solutions, enabling financial institutions to provide secure online banking, mobile banking, and payment solutions to their customers.",
  },
  {
    id: 3,
    title: "ATM Machine",
    image: image6,
    description:
      "A comprehensive intelligence security system to protect your entrance security — including People Inspection, Freight Inspection and Vehicle Inspection.",
  },
];

const endPointSolutions: Solution[] = [
  {
    id: 1,
    title: "Kaspersky Endpoint Security Cloud Plus",
    image: image7,
    description:
      "A robust cybersecurity solution for businesses, offering advanced protection against malware, ransomware and phishing attacks.",
  },
  {
    id: 2,
    title: "McAfee Complete Endpoint Protection",
    image: image11,
    description:
      "Provides a number of technologies to meet the needs of business customers — protecting data and ensuring your business remains compliant with government regulations.",
  },
  {
    id: 3,
    title: "VMware Carbon Black Endpoint",
    image: vmWare,
    description:
      "Ensure comprehensive protection of your organization’s data and customer information against malware, non-malware and living-off-the-land attacks.",
  },
];

const sections = [
  { id: "atmAndBankings", label: "ATM & Banking" },
  { id: "endpoints", label: "EndPoint Devices" },
];

const SolutionCard = ({ item, index }: { item: Solution; index: number }) => (
  <Reveal delay={(index % 3) * 90}>
    <article className="card group flex h-full flex-col overflow-hidden p-0">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-50">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[17px] font-bold text-ink">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">{item.description}</p>
      </div>
    </article>
  </Reveal>
);

const Solutions = () => {
  return (
    <div className="SolutionsPage">
      <NavBar />
      <PageHero title="Solutions" image={endPointsBg} subtitle="Enterprise-grade technology, security and banking solutions, end to end." />

      {/* Section nav */}
      <div className="sticky top-[72px] z-30 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <ul className="mx-auto flex w-[92%] max-w-6xl items-center justify-center gap-3 py-3">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-block rounded-full border border-brand/20 px-5 py-2 text-sm font-medium text-brand-dark transition-all hover:bg-brand hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#F1F6FB] py-16">
        <section id="atmAndBankings" className="scroll-mt-32">
          <Reveal className="text-center">
            <span className="eyebrow justify-center">Finance</span>
            <h2 className="section-title mt-4">ATM &amp; Banking</h2>
          </Reveal>
          <div className="mx-auto mt-12 grid w-[92%] max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {atmAndBankingSolutions.map((item, i) => (
              <SolutionCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>

        <section id="endpoints" className="mt-20 scroll-mt-32">
          <Reveal className="text-center">
            <span className="eyebrow justify-center">Security</span>
            <h2 className="section-title mt-4">Endpoint Solutions</h2>
          </Reveal>
          <div className="mx-auto mt-12 grid w-[92%] max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {endPointSolutions.map((item, i) => (
              <SolutionCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Solutions;
