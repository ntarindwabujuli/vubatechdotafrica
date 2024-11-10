import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import contactBg from "../assets/images/contactus.png";
import getInTouchImage from "../assets/images/contact_us/Image.png";
import image1 from "../assets/images/contact_us/Image (1).png";
import image3 from "../assets/images/contact_us/Image (3).png";
import image4 from "../assets/images/contact_us/Image (4).png";
import bangladesh from "../assets/images/contact_us/bangladesh.png";
import zambia from "../assets/images/contact_us/Flag_of_Zambia.svg.png";
import srilanka from "../assets/images/contact_us/srilanka.jpg";

const ContactUs = () => {
  const countriess = [
    { 
      id: 1, 
      image: image1, 
      phone: "+265 885 57 37 00", 
      email: "info@vubatech.africa", 
      location: "P.O Box 53, City Centre Lilongwe, Malawi." 
    },
    { 
      id: 2, 
      image: zambia, 
      phone: "+260 767 288 903", 
      email: "info@vubatech.africa", 
      location: "Block 67F3, Chilimbulu Road, Chilenje, Lusaka, Zambia." 
    },
    { 
      id: 3, 
      image: image3, 
      phone: "+250 789 009 577", 
      email: "info@vubatech.africa", 
      location: "5th Floor, Umoja House, Opposite RURA HQ, Kigali, Rwanda." 
    },
    { 
      id: 4, 
      image: image4, 
      phone: "+1 702-541-0903", 
      email: "info@vubatech.africa", 
      location: "#89139 Las Vegas, Nevada, United States" 
    },
    { 
      id: 4, 
      image: bangladesh, 
      phone: "+880 195 372 2397", 
      email: "info@vubatech.africa", 
      location: "Al-Basir Plaza, 205/5, Kamalapur Box Culvert Rd, Dhaka 1000" 
    },
    { 
      id: 5, 
      image: srilanka, 
      phone: "+94 777 336 191", 
      email: "info@vubatech.africa", 
      location: "18/4, Kynsey Road, Colombo 08, Sri Lanka." 
    },
  ];

  return (
    <div className="contactUsPage">
      <NavBar />

      <header className="relative h-[300px] bg-cover bg-center" style={{ backgroundImage: `url(${contactBg})` }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold">Contact Us</h1>
        </div>
      </header>

      <section className="container mx-auto p-6 lg:p-12 bg-gray-50 rounded-lg shadow-md my-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="mb-6">
              <label className="text-lg font-medium block mb-2">First Name</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition" placeholder="First name" />
            </div>
            <div className="mb-6">
              <label className="text-lg font-medium block mb-2">Last Name</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition" placeholder="Last name" />
            </div>
            <div className="mb-6">
              <label className="text-lg font-medium block mb-2">Email</label>
              <input type="email" className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition" placeholder="you@company.com" />
            </div>
            <div className="mb-6">
              <label className="text-lg font-medium block mb-2">Phone Number</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition" placeholder="0780..." />
            </div>
            <div className="mb-6">
              <label className="text-lg font-medium block mb-2">Message</label>
              <textarea
  className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition"
  rows={4} // Ensure this is a number, not a string
  placeholder="Your message..."
></textarea>

            </div>
            <div className="flex items-center mb-6">
              <input type="checkbox" className="mr-2" required />
              <label className="text-sm text-gray-600">I agree to the <a href="#" className="text-blue-500 underline">privacy policy</a></label>
            </div>
            <button className="w-full py-3 bg-blue-500 text-white font-semibold rounded-md shadow-md hover:bg-blue-600 transition">Send Message</button>
          </div>

          <div className="hidden lg:flex justify-center">
            <img src={getInTouchImage} alt="Get in touch" className="rounded-lg shadow-lg w-full max-w-lg" />
          </div>
        </div>
      </section>

      <section className="container mx-auto my-10">
        <h2 className="text-center text-3xl font-semibold mb-10">Our Locations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {countriess.map((country) => (
            <div key={country.id} className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out">
              <img src={country.image} alt="" className="w-full h-40 object-cover rounded-md mb-4" />
              <p className="text-gray-700 font-medium">Phone: {country.phone}</p>
              <p className="text-gray-700">Email: <a href={`mailto:${country.email}`} className="text-blue-500 underline">{country.email}</a></p>
              <p className="text-gray-500 mt-2">{country.location}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
