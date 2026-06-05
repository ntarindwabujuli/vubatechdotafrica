import { NavLink } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import PageHero from "./PageHero";

export type CsrLayer = { title: string; image: string; link: string };

type CsrLayoutProps = {
  heroBg: string;
  layers: CsrLayer[];
  whyHeading?: string;
  whyParagraphs: string[];
  whyImage: string;
  whereHeading?: string;
  whereParagraphs: string[];
  gallery: string[];
};

const CsrLayout = ({
  heroBg,
  layers,
  whyHeading = "Why",
  whyParagraphs,
  whyImage,
  whereHeading = "Where We Are",
  whereParagraphs,
  gallery,
}: CsrLayoutProps) => {
  return (
    <div className="CsrPage">
      <NavBar />
      <PageHero
        title="Social Responsibility"
        image={heroBg}
        eyebrow="VubaTech CSR"
        subtitle="Giving back to the communities we serve through technology, education and security."
      />

      {/* Progress / cross-links */}
      <section className="bg-[#F5F5F5] py-16">
        <Reveal className="mx-auto w-[92%] max-w-6xl">
          <span className="eyebrow">Our progress</span>
          <h2 className="mt-3 text-3xl font-semibold text-[#09568D] sm:text-4xl">This Season</h2>
        </Reveal>

        <div className="mx-auto mt-10 grid w-[92%] max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {layers.map((layer, i) => (
            <Reveal key={layer.title} delay={i * 90}>
              <NavLink
                to={layer.link}
                end
                className={({ isActive }) =>
                  [
                    "group relative grid h-[260px] place-items-center overflow-hidden rounded-3xl shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft",
                    isActive ? "ring-2 ring-brand ring-offset-2" : "",
                  ].join(" ")
                }
              >
                <img src={layer.image} alt={layer.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />
                <h3 className="relative z-10 px-6 text-center text-2xl font-bold text-white">
                  {layer.title}
                </h3>
              </NavLink>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="flex justify-center py-16">
        <Reveal className="w-[92%] max-w-3xl">
          <span className="eyebrow">{whyHeading}</span>
          <div className="mt-5 space-y-5 leading-relaxed text-slate-600">
            {whyParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <img src={whyImage} alt="" className="mt-8 w-full rounded-2xl shadow-soft" />
        </Reveal>
      </section>

      {/* Where */}
      <section className="flex justify-center pb-16">
        <Reveal className="w-[92%] max-w-4xl">
          <span className="eyebrow">{whereHeading}</span>
          <div className="mt-5 space-y-5 leading-relaxed text-slate-600 lg:max-w-3xl">
            {whereParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="pb-24">
        <div className="mx-auto grid w-[92%] max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <div className="group overflow-hidden rounded-2xl shadow-card">
                <img
                  src={src}
                  alt=""
                  className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CsrLayout;
