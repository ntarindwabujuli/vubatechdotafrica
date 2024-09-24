import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";
import footerLogo from "../assets/logo.png";
type Props = {};

const Footer = (props: Props) => {
  const company = [
    {
      id: 1,
      name: "About",
    },
    {
      id: 2,
      name: "Partners",
    },
    {
      id: 3,
      name: "Training",
    },
    {
      id: 4,
      name: "Services",
    },
  ];
  const help = [
    {
      id: 1,
      name: "Customer Support",
    },
    {
      id: 2,
      name: "Delivery Details",
    },
    {
      id: 3,
      name: "Terms & Conditions",
    },
    {
      id: 4,
      name: "Privacy Policy",
    },
  ];
  const solutions = [
    {
      id: 1,
      name: "Microsoft Solutions",
    },
    {
      id: 2,
      name: "Leasing",
    },
    {
      id: 3,
      name: "Maintenance",
    },
    {
      id: 4,
      name: "Outsourcing",
    },
  ];

  return (
    <div className="lg:block mt-12">
      <div className="flex block justify-center">
        <div className="w-5/12 px-4">
          <div className="p-2">
            <img
              src={footerLogo}
              alt="Description of the image"
              className="w-24 h-10"
            />
          </div>
        </div>
        <div className="lg:w-5/12 px-4">
          <div className="p-4 lg:float-right lg:flex hidden">
            <a
              href="/contactUs"
              className="linear hover:bg-blue-700 text-white font-bold py-2 px-12 rounded-full text-sm font-normal"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
      <div className="flex justify-center p-3">
        <div className="line w-10/12 border border-gray-200 mb-10"></div>
      </div>
      <div className="lg:flex justify-center">
        <div className="lg:w-4/12 px-4">
          <div className="p-4">
            <p className="text-1xl font-semibold block pb-4">About Us</p>
            <p className="text-sm font-thin block pb-2">
              VUBA Technologies is a diversified, competitive and professional
              service-oriented organization to serve and facilitate prospective
              clients in the field of ICT in particular Application development,
              Network Design, Consultancy, Integration, and Network Security.
            </p>
            <div className="social-icons flex">
              <div className="twiteer-icon px-2 py-3">
              <a href="https://x.com/Vubatech" target="_blank" rel="noopener noreferrer">
                <svg
                  width="16"
                  height="14"
                  viewBox="0 0 16 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.9991 2.35384C15.3991 2.61922 14.7658 2.78508 14.0992 2.88459C14.7658 2.48653 15.2991 1.85625 15.5325 1.09329C14.8992 1.45819 14.1992 1.72356 13.4326 1.88942C12.8326 1.25915 11.966 0.861084 11.0327 0.861084C9.23282 0.861084 7.76623 2.32066 7.76623 4.11197C7.76623 4.37735 7.79957 4.60955 7.86623 4.84176C5.16638 4.70907 2.73318 3.41535 1.09994 1.42501C0.833287 1.9226 0.666629 2.45335 0.666629 3.05046C0.666629 4.17831 1.23326 5.17348 2.13321 5.77058C1.59991 5.73741 1.09994 5.60472 0.633298 5.37252V5.40569C0.633298 6.99796 1.76657 8.32485 3.26648 8.6234C2.99983 8.68974 2.69985 8.72292 2.39987 8.72292C2.19988 8.72292 1.96656 8.68974 1.76657 8.65657C2.19988 9.95029 3.39981 10.9123 4.83306 10.9123C3.69979 11.7748 2.29987 12.3055 0.766624 12.3055C0.499972 12.3055 0.23332 12.3055 0 12.2724C1.46658 13.2012 3.16649 13.7319 5.03305 13.7319C11.066 13.7319 14.3659 8.75609 14.3659 4.44369C14.3659 4.311 14.3659 4.14514 14.3659 4.01245C14.9992 3.58121 15.5658 3.01728 15.9991 2.35384Z"
                    fill="black"
                  />
                </svg>
                </a>
              </div>
              <div className="facebook-icon p-2">
              <a href="https://www.facebook.com/www.vuba.mw/" target="_blank" rel="noopener noreferrer">
                <svg
                  width="11"
                  height="17"
                  viewBox="0 0 11 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.01283 17.6364V9.7227H0.336914V6.63856H3.01283V4.3641C3.01283 1.72461 4.63268 0.287354 6.99859 0.287354C8.13188 0.287354 9.10589 0.371327 9.38974 0.40886V3.16729L7.74886 3.16803C6.46214 3.16803 6.213 3.77653 6.213 4.66948V6.63856H9.2817L8.88214 9.7227H6.213V17.6364H3.01283Z"
                    fill="#18181B"
                  />
                </svg>
                </a>
              </div>
              <div className="insitagram-icon p-2">
              <a href="https://instagram.com/vubatechnologyltd" target="_blank" rel="noopener noreferrer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0-2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm6.5-.25a1.25 1.25 0 0 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM12 4c-2.474 0-2.878.007-4.029.058-.784.037-1.31.142-1.798.332-.434.168-.747.369-1.08.703a2.89 2.89 0 0 0-.704 1.08c-.19.49-.295 1.015-.331 1.798C4.006 9.075 4 9.461 4 12c0 2.474.007 2.878.058 4.029.037.783.142 1.31.331 1.797.17.435.37.748.702 1.08.337.336.65.537 1.08.703.494.191 1.02.297 1.8.333C9.075 19.994 9.461 20 12 20c2.474 0 2.878-.007 4.029-.058.782-.037 1.309-.142 1.797-.331.433-.169.748-.37 1.08-.702.337-.337.538-.65.704-1.08.19-.493.296-1.02.332-1.8.052-1.104.058-1.49.058-4.029 0-2.474-.007-2.878-.058-4.029-.037-.782-.142-1.31-.332-1.798a2.911 2.911 0 0 0-.703-1.08 2.884 2.884 0 0 0-1.08-.704c-.49-.19-1.016-.295-1.798-.331C14.925 4.006 14.539 4 12 4zm0-2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2z" />
                </svg>
                </a>
              </div>
              <div className="linkedin-icon p-2">
              <a href="https://linkedin.com/company/vuba-technology-ltd/" target="_blank" rel="noopener noreferrer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                >
                  <path d="M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z"></path>
                </svg>
               </a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex">
          
        </div>
        <div className="lg:w-2/12 px-4">
          <div className="p-4">
            <p className="text-1xl font-semibold block pb-4">Company</p>
            {company.map((data) => {
              return (
                <ul key={data.id}>
                  <li className="text-sm font-thin block pb-2">{data.name}</li>
                </ul>
              );
            })}
          </div>
        </div>
        <div className="lg:w-2/12 px-4">
          <div className="p-4">
            <p className="text-1xl font-semibold block pb-4">Help</p>
            {help.map((data) => {
              return (
                <ul key={data.id}>
                  <li className="text-sm font-thin block pb-2">{data.name}</li>
                </ul>
              );
            })}
          </div>
        </div>
        <div className="lg:w-2/12 px-4">
          <div className="p-4">
            <p className="text-1xl font-semibold block pb-4">Solutions</p>
            {solutions.map((data) => {
              return (
                <ul key={data.id}>
                  <li className="text-sm font-thin block pb-2">{data.name}</li>
                </ul>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;