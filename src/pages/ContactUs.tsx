import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Mail01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import contactBg from "../assets/images/contactus.png";
import getInTouchImage from "../assets/images/contact_us/Image.png";
import image1 from "../assets/images/contact_us/Image (1).png";
import image3 from "../assets/images/contact_us/Image (3).png";
import image4 from "../assets/images/contact_us/Image (4).png";
import bangladesh from "../assets/images/contact_us/bangladesh.png";
import zambia from "../assets/images/contact_us/Flag_of_Zambia.svg.png";
import srilanka from "../assets/images/contact_us/srilanka.jpg";

const ContactUs = () => {
  const locations = [
    { country: "Malawi", image: image1, phone: "+265 885 57 37 00", email: "info@vubatech.africa", location: "P.O Box 53, City Centre Lilongwe, Malawi." },
    { country: "Zambia", image: zambia, phone: "+260 767 288 903", email: "info@vubatech.africa", location: "Block 67F3, Chilimbulu Road, Chilenje, Lusaka, Zambia." },
    { country: "Rwanda", image: image3, phone: "+250 789 009 577", email: "info@vubatech.africa", location: "5th Floor, Umoja House, Opposite RURA HQ, Kigali, Rwanda." },
    { country: "United States", image: image4, phone: "+1 702-541-0903", email: "info@vubatech.africa", location: "#89139 Las Vegas, Nevada, United States" },
    { country: "Bangladesh", image: bangladesh, phone: "+880 195 372 2397", email: "info@vubatech.africa", location: "Al-Basir Plaza, 205/5, Kamalapur Box Culvert Rd, Dhaka 1000" },
    { country: "Sri Lanka", image: srilanka, phone: "+94 777 336 191", email: "info@vubatech.africa", location: "18/4, Kynsey Road, Colombo 08, Sri Lanka." },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white p-3 shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30";

  return (
    <div className="contactUsPage">
      <NavBar />
      <PageHero title="Contact Us" image={contactBg} subtitle="Talk to our team — we operate across Africa, Asia and the USA." />

      <section className="mx-auto my-16 w-[92%] max-w-6xl">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-soft lg:grid-cols-2 lg:p-10">
          <Reveal>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium text-ink">First Name</label>
                  <input type="text" className={inputClass} placeholder="First name" />
                </div>
                <div>
                  <label className="mb-2 block font-medium text-ink">Last Name</label>
                  <input type="text" className={inputClass} placeholder="Last name" />
                </div>
              </div>
              <div>
                <label className="mb-2 block font-medium text-ink">Email</label>
                <input type="email" className={inputClass} placeholder="you@company.com" />
              </div>
              <div>
                <label className="mb-2 block font-medium text-ink">Phone Number</label>
                <input type="text" className={inputClass} placeholder="0780..." />
              </div>
              <div>
                <label className="mb-2 block font-medium text-ink">Message</label>
                <textarea className={inputClass} rows={4} placeholder="Your message..." />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand" required />
                I agree to the{" "}
                <a href="#" className="text-brand underline">privacy policy</a>
              </label>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </Reveal>

          <Reveal delay={120} className="hidden items-center justify-center lg:flex">
            <img src={getInTouchImage} alt="Get in touch" className="w-full max-w-lg rounded-2xl shadow-soft" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto my-16 w-[92%] max-w-6xl">
        <Reveal className="text-center">
          <span className="eyebrow justify-center">Worldwide</span>
          <h2 className="section-title mt-4">Our Locations</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((loc, i) => (
            <Reveal key={`${loc.country}-${i}`} delay={(i % 3) * 90}>
              <div className="card flex h-full flex-col overflow-hidden p-0">
                <div className="relative h-40 overflow-hidden">
                  <img src={loc.image} alt={loc.country} className="h-full w-full object-cover" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {loc.country}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 text-sm">
                  <p className="flex items-center gap-2.5 font-medium text-ink">
                    <HugeiconsIcon icon={Call02Icon} size={18} className="shrink-0 text-brand" />
                    {loc.phone}
                  </p>
                  <p className="flex items-center gap-2.5 text-slate-600">
                    <HugeiconsIcon icon={Mail01Icon} size={18} className="shrink-0 text-brand" />
                    <a href={`mailto:${loc.email}`} className="text-brand underline">{loc.email}</a>
                  </p>
                  <p className="flex items-start gap-2.5 text-slate-500">
                    <HugeiconsIcon icon={Location01Icon} size={18} className="mt-0.5 shrink-0 text-brand" />
                    {loc.location}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
