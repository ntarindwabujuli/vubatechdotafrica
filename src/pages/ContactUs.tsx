import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

import contactBg from "../assets/images/contactus.png";
import getInTouchImage from "../assets/images/contact_us/Image.png";

import image1 from "../assets/images/contact_us/Image (1).png";
import image2 from "../assets/images/contact_us/Image (2).png";
import image3 from "../assets/images/contact_us/Image (3).png";
import image4 from "../assets/images/contact_us/Image (4).png";
import image5 from "../assets/images/contact_us/Image (5).png";

const ContactUs = () => {
  // function contact(){
  //     window.alert("Message processing!");
  // }

  const countriess = [
    {
      id: 1,
      image: image1,
      phone: "+265 885 57 37 00",
      email: "info@vubatech.africa",
      location: "P.O BoX 53,City CentreLilongwe, Malawi.",
    },
    {
      id: 2,
      image: image2,
      phone: "+265 885 57 37 00",
      email: "info@vubatech.africa",
      location: "P.O BoX 53,City CentreLilongwe, Malawi.",
    },
    {
      id: 3,
      image: image3,
      phone: "+250 789 009 577",
      email: "info@vubatech.africa",
      location:
        "4th Floor,K. Diamond House,Opposite IPRC university, Kicukiro,Kigali, Rwanda.",
    },
    {
      id: 4,
      image: image4,
      phone: "+1 702-541-0903",
      email: "info@vubatech.africa",
      location: "#89139Las Vegas,Nevada,United States",
    },
    {
      id: 5,
      image: image5,
      phone: "+1 702-541-0903",
      email: "info@vubatech.africa",
      location:
        "205/1, Al-Basir Plaz,Box Culbert Road,3 rd Floor, Fakirapool, MotMotheel, Dhaka-1000",
    },
  ];
  return (
    <div className="contactUsPage">
      <NavBar />

      <div className="h-[279px] w-full relative">
        <img src={contactBg} alt="" className="w-full h-full object-fit"></img>
        <div className="absolute left-0 top-0 w-full h-full flex items-center justify-center">
          <h1 className="text-white text-[50px] lg:text-[90px] font-extrabold">
            Contact Us
          </h1>
        </div>
      </div>

      <div className="form flex flex-wrap ml-6 my-20 lg:w-[85%] lg:mx-auto">
        <div className="w-full lg:w-1/2 pb-4">
          <div className="flex name-inputs">
            <div className="w-1/2">
              <p className="text-md font-normal block pb-1 pl-1">First Name</p>
              <input
                className="border-[1.5px] w-[80%] border-gray-400 py-1 pl-2 rounded-[5px]"
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First name"
              />
            </div>
            <div className="w-1/2">
              <p className="text-md font-normal block pb-1 pl-1">Last Name</p>
              <input
                className="border-[1.5px] w-[80%] border-gray-400 py-1 pl-2 rounded-[5px]"
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last name"
              />
            </div>
          </div>
          <div className="email-input w-full py-5">
            <p className="text-md font-normal block pb-1 pl-1">Email</p>
            <input
              className="w-[90%] border-[1.5px] border-gray-400 py-1 pl-2 rounded-[5px]"
              type="email"
              id="email"
              name="email"
              placeholder="you@company.com"
            />
          </div>
          <div className="phone-input w-full">
            <p className="text-md font-normal block pb-1 pl-1">Phone number</p>
            <input
              className="w-[90%] border-[1.5px] border-gray-400 py-1 pl-2 rounded-[5px]"
              type="email"
              id="phone"
              name="text"
              placeholder="0780..."
            />
          </div>
          <div className="message-input w-full py-5">
            <p className="text-md font-normal block pb-1 pl-1">Message</p>
            <textarea
              name="message"
              id="message"
              className="w-[90%] h-[100px] border-[1.5px] border-gray-400 py-1 pl-2 rounded-[5px]"
              required
            ></textarea>
          </div>
          <div className="check-box flex">
            <input type="checkbox" name="privatePolicy" required />{" "}
            <p className="pl-1 text-gray-500">
              You agree to our friendly{" "}
              <a href="#" className="pl-1 underline">
                private policy
              </a>{" "}
            </p>
          </div>
          <div className="py-4">
            <button className="w-[90%] linear text-white py-2 rounded-[6px]">
              Send message
            </button>
          </div>
        </div>
        <div className="w-full lg:w-1/2 lg:flex hidden">
          <div className="lg:pl-8 rounded-[20px] h-full">
            <img
              className="w-full max-w-[560px] h-full max-h-[485px] rounded-[20px]"
              src={getInTouchImage}
              alt="contact image"
            />
          </div>
        </div>
      </div>

      <div className="mt-[30px] flex flex-wrap w-[95%] lg:w-[87%] mx-auto justify-around gap-y-[26px]">
        {countriess.map((country) => {
          return (
            <div
              key={country.id}
              className="bg-white p-[24px] pb-[32px] w-full lg:w-[30%]"
              style={{
                boxShadow:
                  "10px 12px 14px 10px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
              }}
            >
              <img
                src={country.image}
                alt=""
                className="w-full h-[240px] bg-gray-100"
              />
              <div className="flex py-8 px-1">
                <div className="logo pt-1">
                  <svg
                    width="20"
                    height="19"
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.5 8.9751C13.2167 8.9751 12.9792 8.87926 12.7875 8.6876C12.5958 8.49593 12.5 8.25843 12.5 7.9751C12.5 7.69176 12.5958 7.45426 12.7875 7.2626C12.9792 7.07093 13.2167 6.9751 13.5 6.9751C13.7833 6.9751 14.0208 7.07093 14.2125 7.2626C14.4042 7.45426 14.5 7.69176 14.5 7.9751C14.5 8.25843 14.4042 8.49593 14.2125 8.6876C14.0208 8.87926 13.7833 8.9751 13.5 8.9751ZM11 6.5251L9.95 5.4751C10.4333 4.99176 10.9792 4.62093 11.5875 4.3626C12.1958 4.10426 12.8333 3.9751 13.5 3.9751C14.1667 3.9751 14.8042 4.10426 15.4125 4.3626C16.0208 4.62093 16.5667 4.99176 17.05 5.4751L16 6.5251C15.6667 6.19176 15.2875 5.93343 14.8625 5.7501C14.4375 5.56676 13.9833 5.4751 13.5 5.4751C13.0167 5.4751 12.5625 5.56676 12.1375 5.7501C11.7125 5.93343 11.3333 6.19176 11 6.5251ZM8.9 4.3751L7.85 3.3251C8.6 2.5751 9.4625 1.99593 10.4375 1.5876C11.4125 1.17926 12.4333 0.975098 13.5 0.975098C14.5667 0.975098 15.5875 1.17926 16.5625 1.5876C17.5375 1.99593 18.4 2.5751 19.15 3.3251L18.1 4.3751C17.4833 3.75843 16.7792 3.2876 15.9875 2.9626C15.1958 2.6376 14.3667 2.4751 13.5 2.4751C12.6333 2.4751 11.8083 2.64176 11.025 2.9751C10.2417 3.30843 9.53333 3.7751 8.9 4.3751ZM16.95 19.0001C14.8 19.0001 12.7042 18.5209 10.6625 17.5626C8.62083 16.6043 6.8125 15.3376 5.2375 13.7626C3.6625 12.1876 2.39583 10.3793 1.4375 8.3376C0.479167 6.29593 0 4.2001 0 2.0501C0 1.7501 0.1 1.5001 0.3 1.3001C0.5 1.1001 0.75 1.0001 1.05 1.0001H5.1C5.33333 1.0001 5.54167 1.0751 5.725 1.2251C5.90833 1.3751 6.01667 1.56676 6.05 1.8001L6.7 5.3001C6.73333 5.53343 6.72917 5.74593 6.6875 5.9376C6.64583 6.12926 6.55 6.3001 6.4 6.4501L3.975 8.9001C4.675 10.1001 5.55417 11.2251 6.6125 12.2751C7.67083 13.3251 8.83333 14.2334 10.1 15.0001L12.45 12.6501C12.6 12.5001 12.7958 12.3876 13.0375 12.3126C13.2792 12.2376 13.5167 12.2168 13.75 12.2501L17.2 12.9501C17.4333 13.0001 17.625 13.1126 17.775 13.2876C17.925 13.4626 18 13.6668 18 13.9001V17.9501C18 18.2501 17.9 18.5001 17.7 18.7001C17.5 18.9001 17.25 19.0001 16.95 19.0001ZM3.025 7.0001L4.675 5.3501L4.25 3.0001H2.025C2.10833 3.68343 2.225 4.35843 2.375 5.0251C2.525 5.69176 2.74167 6.3501 3.025 7.0001ZM11.975 15.9501C12.625 16.2334 13.2875 16.4584 13.9625 16.6251C14.6375 16.7918 15.3167 16.9001 16 16.9501V14.7501L13.65 14.2751L11.975 15.9501Z"
                      fill="#1C1B1F"
                    />
                  </svg>
                </div>
                <div className="pl-5">
                  <p>{country.phone}</p>
                </div>
              </div>

              <div className="flex px-1">
                <div className="logo pt-1">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_50_235"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="24"
                      height="24"
                    >
                      <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_50_235)">
                      <path
                        d="M4 20C3.45 20 2.97917 19.8042 2.5875 19.4125C2.19583 19.0208 2 18.55 2 18V6C2 5.45 2.19583 4.97917 2.5875 4.5875C2.97917 4.19583 3.45 4 4 4H14.1C14.0333 4.33333 14 4.66667 14 5C14 5.33333 14.0333 5.66667 14.1 6H4L12 11L15.65 8.725C15.8833 8.94167 16.1375 9.12917 16.4125 9.2875C16.6875 9.44583 16.975 9.58333 17.275 9.7L12 13L4 8V18H20V9.9C20.3833 9.81667 20.7417 9.7 21.075 9.55C21.4083 9.4 21.7167 9.21667 22 9V18C22 18.55 21.8042 19.0208 21.4125 19.4125C21.0208 19.8042 20.55 20 20 20H4ZM19 8C18.1667 8 17.4583 7.70833 16.875 7.125C16.2917 6.54167 16 5.83333 16 5C16 4.16667 16.2917 3.45833 16.875 2.875C17.4583 2.29167 18.1667 2 19 2C19.8333 2 20.5417 2.29167 21.125 2.875C21.7083 3.45833 22 4.16667 22 5C22 5.83333 21.7083 6.54167 21.125 7.125C20.5417 7.70833 19.8333 8 19 8Z"
                        fill="#1C1B1F"
                      />
                    </g>
                  </svg>
                </div>
                <div className="pl-5">
                  <p>{country.email}</p>
                </div>
              </div>

              <div className="flex px-1 py-8">
                <div className="logo pt-1">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_50_253"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="24"
                      height="24"
                    >
                      <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_50_253)">
                      <path
                        d="M12 12C12.55 12 13.0208 11.8042 13.4125 11.4125C13.8042 11.0208 14 10.55 14 10C14 9.45 13.8042 8.97917 13.4125 8.5875C13.0208 8.19583 12.55 8 12 8C11.45 8 10.9792 8.19583 10.5875 8.5875C10.1958 8.97917 10 9.45 10 10C10 10.55 10.1958 11.0208 10.5875 11.4125C10.9792 11.8042 11.45 12 12 12ZM12 19.35C14.0333 17.4833 15.5417 15.7875 16.525 14.2625C17.5083 12.7375 18 11.3833 18 10.2C18 8.38333 17.4208 6.89583 16.2625 5.7375C15.1042 4.57917 13.6833 4 12 4C10.3167 4 8.89583 4.57917 7.7375 5.7375C6.57917 6.89583 6 8.38333 6 10.2C6 11.3833 6.49167 12.7375 7.475 14.2625C8.45833 15.7875 9.96667 17.4833 12 19.35ZM12 22C9.31667 19.7167 7.3125 17.5958 5.9875 15.6375C4.6625 13.6792 4 11.8667 4 10.2C4 7.7 4.80417 5.70833 6.4125 4.225C8.02083 2.74167 9.88333 2 12 2C14.1167 2 15.9792 2.74167 17.5875 4.225C19.1958 5.70833 20 7.7 20 10.2C20 11.8667 19.3375 13.6792 18.0125 15.6375C16.6875 17.5958 14.6833 19.7167 12 22Z"
                        fill="#1C1B1F"
                      />
                    </g>
                  </svg>
                </div>
                <div className="pl-5">
                  <p>{country.location}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Footer />
    </div>
  );
};

export default ContactUs;
