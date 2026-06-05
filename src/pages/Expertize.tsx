import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import expertizeImage from "@/assets/images/expertise.png";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ServerStack01Icon,
  ConnectIcon,
  ShieldIcon,
  ComputerIcon,
  BankIcon,
  BubbleChatIcon,
  DashboardSquare01Icon,
  CloudIcon,
} from "@hugeicons/core-free-icons";

const expertizeData = [
  {
    id: 1,
    icon: ServerStack01Icon,
    title: "Data Center / Enterprise Infrastructure Solutions",
    description:
      "VubaTech has vast expertise in deploying mission-critical Server and Storage infrastructures for customers in East Africa. We continue to deploy and support large infrastructure projects for leading businesses across the region.",
  },
  {
    id: 2,
    icon: ConnectIcon,
    title: "Enterprise Networking & Infrastructure Cabling",
    description:
      "The rush of cloud computing, virtualization and mobility has created unforeseen network challenges within organizations — we design networks built to scale.",
  },
  {
    id: 3,
    icon: ShieldIcon,
    title: "Data Center / Enterprise Security",
    description:
      "Access to information is key, and consumerization of IT is pushing the limits of access. We want information anytime, anywhere, on any device — so security is paramount.",
  },
  {
    id: 4,
    icon: ComputerIcon,
    title: "Personal Computing & Office Automation",
    description:
      "IT is a combination of applications, data and ICT infrastructure. Infrastructure provides the vehicle, data creates the knowledge repository, and applications drive the results you expect.",
  },
  {
    id: 5,
    icon: BankIcon,
    title: "Banking & Payment Solutions",
    description:
      "VubaTech has vast expertise in deploying mission-critical banking and payment infrastructures, supporting large projects for leading financial businesses across East Africa.",
  },
  {
    id: 6,
    icon: BubbleChatIcon,
    title: "Unified Communications & Contact Center",
    description:
      "Communication is key. Today, businesses make decisions faster and stay more agile through ever-evolving communication and collaboration technologies.",
  },
  {
    id: 7,
    icon: DashboardSquare01Icon,
    title: "Business Applications",
    description:
      "Organizations need critical IT systems to always be available. As challenges grow with complex regulations and cost pressures, IT becomes the platform for success at every scale.",
  },
  {
    id: 8,
    icon: CloudIcon,
    title: "Cloud Services",
    description:
      "The banking sector in East Africa faces a technology gap between bank and customer. VubaTech’s cloud solutions leverage this opportunity to bridge that gap.",
  },
];

const Expertize = () => {
  return (
    <div className="ExpertizePage">
      <NavBar />
      <PageHero title="Expertise" image={expertizeImage} subtitle="Deep, multi-domain capability — from data centers to cloud and security." />

      <section className="bg-[#F7FAFD] py-20">
        <Reveal className="text-center">
          <span className="eyebrow justify-center">What we do best</span>
          <h2 className="section-title mt-4">Areas of Expertise</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            Eight core domains where VubaTech delivers end-to-end, mission-critical solutions.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid w-[92%] max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {expertizeData.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 80}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                {/* top accent bar */}
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-deep transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <div className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                    <HugeiconsIcon icon={item.icon} size={28} />
                  </div>
                  <span className="text-sm font-bold tracking-widest text-slate-300">
                    {item.id.toString().padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-[19px] font-bold leading-snug text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Expertize;
