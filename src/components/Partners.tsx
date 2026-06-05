import { Link } from "react-router-dom";
import MarqueeImport from "react-fast-marquee";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { firstRow, secondRow } from "./elements/partners";
import Reveal from "./Reveal";

// react-fast-marquee ships CommonJS without an `__esModule` flag, so under
// Vite 8's module interop the default import can resolve to the module
// namespace object ({ default: Marquee }) instead of the component itself.
// Unwrap defensively so it works regardless of how interop resolves it.
const FastMarquee: any = (MarqueeImport as any)?.default ?? MarqueeImport;

const LogoTile = ({ src, description }: { src: string; description?: string }) => (
  <div className="group mx-3 flex min-h-[100px] w-44 items-center justify-center rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card md:mx-4 md:w-52">
    <img
      src={src}
      alt={description || "Partner logo"}
      className="max-h-14 w-auto max-w-[85%] object-contain grayscale-0 transition-all duration-300 group-hover:grayscale"
    />
  </div>
);

const Partners = () => {
  return (
    <section className="bg-ink py-20">
      <Reveal className="text-center">
        <span className="eyebrow justify-center text-brand-light">Technology partners</span>
        <h2 className="mt-4 text-[30px] sm:text-[40px] font-bold text-white">Our Partners</h2>
      </Reveal>

      <div className="mt-12 space-y-6">
        <FastMarquee direction="right" gradient gradientColor="#0B1220" gradientWidth={80} speed={45} pauseOnHover>
          {firstRow.map((item: any, index: number) => (
            <LogoTile key={`r1-${index}`} src={item.src} description={item.description} />
          ))}
        </FastMarquee>

        <FastMarquee direction="left" gradient gradientColor="#0B1220" gradientWidth={80} speed={45} pauseOnHover>
          {secondRow.map((item: any, index: number) => (
            <LogoTile key={`r2-${index}`} src={item.src} description={item.description} />
          ))}
        </FastMarquee>
      </div>

      <div className="mt-12 flex justify-center">
        <Link to="/partners" className="btn-primary">
          View all partners
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
        </Link>
      </div>
    </section>
  );
};

export default Partners;
