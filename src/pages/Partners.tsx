import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

import partersBg from "../assets/images/partners.png";

import image1 from "../assets/images/partners/IBM_logo 1.png";
import image2 from "../assets/images/partners/Sophos-Intercept-X 1.png";
import image3 from "../assets/images/partners/Dell_Logo.png";
import image4 from "../assets/images/partners/d3logosq 1.png";
import image5 from "../assets/images/partners/JUNIPPER.png";
import image6 from "../assets/images/partners/apc-logo 1.png";
import image7 from "../assets/images/partners/Lenovo_logo_2015.png";
import image8 from "../assets/images/partners/1280px-Avaya_Logo.png";
import image9 from "../assets/images/partners/McAfee-Logo 1.png";
import image10 from "../assets/images/partners/Oracle-logo.png";
import image11 from "../assets/images/partners/Fortinet_logo.png";
import image12 from "../assets/images/partners/Broadcom_Ltd_Logo.png";
import image13 from "../assets/images/partners/Adobe-Logo-2017.png";
import image14 from "../assets/images/partners/Trend-Micro-Logo.png";
import image15 from "../assets/images/partners/Brocade-Logo 1.png";
import image16 from "../assets/images/partners/HP-Logo 1.png";
import image17 from "../assets/images/partners/IBM-57502b16 1.png";
import image18 from "../assets/images/partners/Mikrotik_logo.png";
import image19 from "../assets/images/partners/Vmware.png";
import image20 from "../assets/images/partners/Arista-Logo 1.png";
import image21 from "../assets/images/partners/savic-technologies-logo 1.png";
import image22 from "../assets/images/partners/Cisco-Symbol.png";
import image23 from "../assets/images/partners/gebig 1.png";
import image24 from "../assets/images/partners/Microsoft_logo_(2012).png";
import image25 from "../assets/images/partners/Symantec_logo10.png";
import image26 from "../assets/images/partners/huawei_logo_icon_170010 1.png";
import image27 from "../assets/images/partners/Commvault_logo_2019 1.png";
import image28 from "../assets/images/partners/Aruba_Networks_logo 1.png";
import image29 from "../assets/images/partners/stratuscloud-logo.png";
import image30 from "../assets/images/partners/Freshworks_Logo.png";
import image31 from "../assets/images/partners/forcepoint.png";
import image32 from "../assets/images/partners/grandstream.png";
import image33 from "../assets/images/partners/PROXMOX-768x269.png";
import image34 from "../assets/images/partners/redhat.png";
import image35 from "../assets/images/partners/Suse-Logo-580x224_tcm67-102997.png";
import image36 from "../assets/images/partners/Palo-Alto-Logo-1-410x150.png";
import image37 from "../assets/images/partners/Check_Point_logo_2022.svg.png";
import image38 from "../assets/images/partners/tenable-logo.png";
import image39 from "../assets/images/partners/Barracuda-Networks-logo-e1527116571379.png";
import image40 from "../assets/images/partners/hsei.png";

const partners: { src: string; name: string }[] = [
  { src: image1, name: "IBM" },
  { src: image2, name: "Sophos" },
  { src: image3, name: "Dell" },
  { src: image4, name: "D3" },
  { src: image5, name: "Juniper" },
  { src: image6, name: "APC" },
  { src: image7, name: "Lenovo" },
  { src: image8, name: "Avaya" },
  { src: image9, name: "McAfee" },
  { src: image10, name: "Oracle" },
  { src: image11, name: "Fortinet" },
  { src: image12, name: "Broadcom" },
  { src: image13, name: "Adobe" },
  { src: image14, name: "Trend Micro" },
  { src: image15, name: "Brocade" },
  { src: image16, name: "HP" },
  { src: image17, name: "IBM" },
  { src: image18, name: "Mikrotik" },
  { src: image19, name: "VMware" },
  { src: image20, name: "Arista" },
  { src: image21, name: "Savic" },
  { src: image22, name: "Cisco" },
  { src: image23, name: "Gebig" },
  { src: image24, name: "Microsoft" },
  { src: image25, name: "Symantec" },
  { src: image26, name: "Huawei" },
  { src: image27, name: "Commvault" },
  { src: image28, name: "Aruba" },
  { src: image29, name: "Stratus Cloud" },
  { src: image30, name: "Freshworks" },
  { src: image31, name: "Forcepoint" },
  { src: image32, name: "Grandstream" },
  { src: image33, name: "Proxmox" },
  { src: image34, name: "Red Hat" },
  { src: image35, name: "SUSE" },
  { src: image36, name: "Palo Alto" },
  { src: image37, name: "Check Point" },
  { src: image38, name: "Tenable" },
  { src: image39, name: "Barracuda" },
  { src: image40, name: "hSEI" },
];

const Partners = () => {
  return (
    <div className="PartnersPage">
      <NavBar />
      <PageHero title="Partners" image={partersBg} subtitle="We work with the world's leading technology vendors to deliver best-in-class solutions." />

      {/* Stats strip */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid w-[92%] max-w-5xl grid-cols-3 divide-x divide-slate-100 py-10 text-center">
          {[
            { value: `${partners.length}+`, label: "Global vendors" },
            { value: "5+", label: "Countries served" },
            { value: "200+", label: "Joint deployments" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-gradient-brand text-[34px] font-bold sm:text-[44px]">{s.value}</div>
              <div className="mt-1 text-sm text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F1F6FB] py-20">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-70" />
        <Reveal className="relative text-center">
          <span className="eyebrow justify-center">Our ecosystem</span>
          <h2 className="section-title mt-4">Technology Partners</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            We partner with the world’s leading vendors to architect, deploy and support
            best-in-class solutions.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-14 grid w-[92%] max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {partners.map((partner, i) => (
            <Reveal key={`${partner.name}-${i}`} delay={(i % 5) * 45}>
              <div className="group relative grid h-28 place-items-center overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-card">
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="max-h-12 w-auto max-w-[80%] object-contain grayscale-0 transition-all duration-300 group-hover:grayscale"
                />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-brand to-brand-dark py-1.5 text-center text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
                  {partner.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partners;
