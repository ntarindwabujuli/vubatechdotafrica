import React from "react";
import "./styles.css";
import navLogo from "../assets/vubatech.png";

type Props = {};

const NavBar = (props: Props) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-[#00A3FF] sticky top-0 shadow-lg z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/">
            <img
              src={navLogo}
              alt="VubaTech Logo"
              className="h-12 md:h-14 transition-all duration-300 ease-in-out transform hover:scale-105"
            />
          </a>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex space-x-8 items-center text-white font-poppins">
          <ul className="flex space-x-6 text-lg font-semibold">
            <li>
              <a
                href="/"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/projects"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="/expertize"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Experts
              </a>
            </li>
            <li>
              <a
                href="/partners"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Partners
              </a>
            </li>
            <li>
              <a
                href="/solutions"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Solutions
              </a>
            </li>
            <li>
              <a
                href="/csr"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                CSR
              </a>
            </li>
            <li>
              <a
                href="https://domains.vubatech.africa"
                className="transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Domains
              </a>
            </li>
          </ul>

          {/* Contact Us Button */}
          <a
            href="/contactUs"
            className="ml-6 inline-block px-8 py-3 rounded-full bg-white text-[#00A3FF] font-bold text-sm hover:bg-[#00A3FF] hover:text-white transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="lg:hidden flex items-center">
          <button
            type="button"
            className="text-white focus:outline-none"
            onClick={handleToggle}
          >
            <svg
              className="w-6 h-6 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 19 19"
            >
              {isOpen ? (
                <path
                  className="fill-current"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M5 8h14v2H5zm0 5h14v2H5zm0 5h14v2H5z"
                />
              ) : (
                <path
                  className="fill-current"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="bg-[#00A3FF] p-4 lg:hidden">
          <ul className="text-white space-y-3">
            <li>
              <a
                href="/"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/projects"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="/expertize"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Experts
              </a>
            </li>
            <li>
              <a
                href="/partners"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Partners
              </a>
            </li>
            <li>
              <a
                href="/solutions"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Solutions
              </a>
            </li>
            <li>
              <a
                href="/csr"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                CSR
              </a>
            </li>
            <li>
              <a
                href="https://domains.vubatech.africa"
                className="block text-lg font-medium transition-all duration-300 transform hover:text-[#FFED00] hover:scale-105"
              >
                Domains
              </a>
            </li>
          </ul>

          <div className="mt-4">
            <a
              href="/contactUs"
              className="block text-white font-semibold py-2 px-9 rounded-full text-lg text-center bg-[#00A3FF] hover:bg-white hover:text-[#00A3FF] transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
