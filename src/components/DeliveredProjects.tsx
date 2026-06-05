import image1 from "../assets/images/projects/1.png";
import image2 from "../assets/images/projects/2.png";
import image3 from "../assets/images/projects/3.png";
import image4 from "../assets/images/projects/4.png";
import image5 from "../assets/images/projects/5.png";
import image6 from "../assets/images/projects/6.png";
import Reveal from "./Reveal";

const DeliveredProjects = () => {
  const projects = [
    {
      id: 1,
      title: "RWANDA INTERNET EXCHANGE POINT (RINEX) DR-DISASTER RECOVERY SITE",
      image: image1,
      description:
        "Supply, installation and configuration of Cisco Routers, Cisco Switches, EMC Hyper Converged Infrastructure at Primary and DR sites, SOPHOS firewalls and JUNIPER datacenter switches.",
    },
    {
      id: 2,
      title: "FEDA / AFREXIM BANK — MAIN DATACENTER",
      image: image2,
      description:
        "Supply, installation, configuration and training on PALOALTO PAN-PA-460 — two firewalls active and redundant, including High Availability (HA).",
    },
    {
      id: 3,
      title: "DAVIS CAMPUS — AKILAH COLLEGE FOR WOMEN",
      image: image3,
      description:
        "Supply, installation and configuration of Cisco Meraki solutions including Meraki Firewall, Switches and APs — a VubaTech partnership with Cisco Systems across a wide range of networking projects.",
    },
    {
      id: 4,
      title: "UNGUKA BANK",
      image: image4,
      description:
        "Supply, installation and configuration of Windows Servers.",
    },
    {
      id: 5,
      title: "BANK OF CEYLON",
      image: image5,
      description:
        "Bank of Ceylon is the biggest bank in Sri Lanka. Supply, installation and configuration of Local Area Networks, fiber network installation and security systems for 170 branches across the country.",
    },
    {
      id: 6,
      title: "GIZ MALAWI",
      image: image6,
      description:
        "Supply and installation of ICT equipment for various projects.",
    },
  ];

  return (
    <section className="py-20">
      <Reveal className="text-center">
        <span className="eyebrow justify-center">Our work</span>
        <h2 className="section-title mt-4">Delivered Projects</h2>
      </Reveal>

      <div className="mx-auto mt-12 grid w-[92%] max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 90}>
            <article className="card group flex h-full flex-col overflow-hidden p-0">
              <div className="relative h-[220px] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[16px] font-bold leading-snug text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {project.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default DeliveredProjects;
