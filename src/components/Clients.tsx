import airtel from "../assets/images/clinets/Airtel-Logo.png";
import maicc from "../assets/images/clinets/maicc-logo-black.png";
import urwegoLogo from "../assets/images/clinets/Urwego_full-color.png";
import ungukaLogo from "../assets/images/clinets/ungukabank_logo.png";
import ngaliLogo from "../assets/images/clinets/download-removebg-preview (3).png";
import celebz from "../assets/images/clinets/CELEBZ-removebg-preview.png";
import cur from "../assets/images/clinets/cur-removebg-preview.png";
import fedaLogo from "../assets/images/clinets/FEDA-logo.png";
import akilah from "../assets/images/clinets/akilah-removebg-preview.png";
import locus from "../assets/images/clinets/LD-logo-removebg-preview.png";
import kbLogo from "../assets/images/clinets/KB.png";
import rpeca from "../assets/images/clinets/rpeca-removebg-preview.png";
import mayFair from "../assets/images/clinets/MAYFAIR.png";
import rinex from "../assets/images/clinets/rinex.png";
import ricta from "../assets/images/clinets/ricta.png";
import bankofafrica from "../assets/images/clinets/bankofafrica-removebg-preview.png";
import Reveal from "./Reveal";

const clients = [
  { src: airtel, name: "Airtel" },
  { src: maicc, name: "MAICC" },
  { src: urwegoLogo, name: "Urwego" },
  { src: ungukaLogo, name: "Unguka Bank" },
  { src: ngaliLogo, name: "Ngali" },
  { src: celebz, name: "Celebz" },
  { src: cur, name: "CUR" },
  { src: fedaLogo, name: "FEDA" },
  { src: akilah, name: "Akilah" },
  { src: locus, name: "Locus" },
  { src: kbLogo, name: "KB" },
  { src: rpeca, name: "RPECA" },
  { src: mayFair, name: "Mayfair" },
  { src: rinex, name: "Rinex" },
  { src: ricta, name: "RICTA" },
  { src: bankofafrica, name: "Bank of Africa" },
];

const Clients = () => {
  return (
    <section className="relative border-y border-slate-100 bg-slate-50 py-24">
      <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-60" />
      <Reveal className="relative text-center">
        <span className="eyebrow justify-center">Trusted by</span>
        <h2 className="section-title mt-4">Our Clients</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Leading banks, telcos and institutions across the region rely on VubaTech.
        </p>
      </Reveal>

      <div className="relative mx-auto mt-14 grid w-[92%] max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {clients.map((client, i) => (
          <Reveal key={client.name} delay={(i % 4) * 70}>
            <div className="group grid h-28 place-items-center rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card">
              <img
                src={client.src}
                alt={client.name}
                className="max-h-14 w-auto max-w-[80%] object-contain grayscale-0 transition-all duration-300 group-hover:grayscale"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Clients;
