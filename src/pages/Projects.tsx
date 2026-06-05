import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import DeliveredProjects from "@/components/DeliveredProjects";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

import projectBg from "../assets/images/projects.png";
import image7 from "../assets/images/projects/4.png";
import image8 from "../assets/images/projects/5.png";
import image10 from "../assets/images/projects/indian.png";

const Projects = () => {
  const moreProjects = [
    {
      id: 1,
      title: "NGALI HOLDING",
      image: image7,
      description:
        "Supply and installation of Windows Servers and various software licenses.",
    },
    {
      id: 2,
      title: "WATER FOR PEOPLE",
      image: image8,
      description:
        "Supply and installation of Ubiquiti APs for various sites.",
    },
    {
      id: 3,
      title: "INDIAN EMBASSY OF MALAWI",
      image: image10,
      description: "Supply and installation of various IT equipment.",
    },
  ];

  return (
    <div className="ProjectsPage">
      <NavBar />
      <PageHero title="Projects" image={projectBg} subtitle="A selection of mission-critical deployments we've delivered across continents." />

      {/* Stats strip */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid w-[92%] max-w-5xl grid-cols-2 gap-y-8 py-10 text-center sm:grid-cols-4 sm:divide-x sm:divide-slate-100">
          {[
            { value: "200+", label: "Projects delivered" },
            { value: "5+", label: "Countries" },
            { value: "50+", label: "Enterprise clients" },
            { value: "99.99%", label: "Uptime delivered" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-gradient-brand text-[30px] font-bold sm:text-[40px]">{s.value}</div>
              <div className="mt-1 text-sm text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <DeliveredProjects />

      <section className="pb-24">
        <Reveal className="text-center">
          <span className="eyebrow justify-center">More work</span>
          <h2 className="section-title mt-4">Other Projects</h2>
        </Reveal>
        <div className="mx-auto mt-12 grid w-[92%] max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 90}>
              <article className="card group flex h-full flex-col overflow-hidden p-0">
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark backdrop-blur-sm">
                    Deployment
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[16px] font-bold leading-snug text-ink">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{project.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
