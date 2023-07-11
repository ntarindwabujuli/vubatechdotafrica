import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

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

const Partners = () => {
  const firstLow = [
    {
      id: 1,
      src: image1,
      description: "IBM",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 2,
      src: image2,
      description: "SOPHOS",
      containerClass: "flex justify-center",
      class: "h-20",
    },
    {
      id: 3,
      src: image3,
      description: "DELL",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image4,
      description: "D3",
      containerClass: "flex justify-center py-4",
      class: "h-12",
    },
    {
      id: 5,
      src: image5,
      description: "Juniper",
      containerClass: "flex justify-center py-6",
      class: "h-8",
    },
  ];

  const secondLow = [
    {
      id: 1,
      src: image6,
      description: "APC",
      containerClass: "flex justify-center",
      class: "w-20 h-20",
    },
    {
      id: 2,
      src: image7,
      description: "Lenovo",
      containerClass: "flex justify-center py-6",
      class: "w-24 h-6",
    },
    {
      id: 3,
      src: image8,
      description: "Avaya",
      containerClass: "flex justify-center pt-7",
      class: "h-8",
    },
    {
      id: 4,
      src: image9,
      description: "MCfee",
      containerClass: "flex justify-center",
      class: "h-20",
    },
    {
      id: 5,
      src: image10,
      description: "Oracle",
      containerClass: "flex justify-center",
      class: "h-20",
    },
  ];

  const thirdLow = [
    {
      id: 1,
      src: image11,
      description: "Fortinet",
      containerClass: "flex justify-center py-7",
      class: "w-30 h-5",
    },
    {
      id: 2,
      src: image12,
      description: "Broadcom",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 3,
      src: image13,
      description: "Adobe",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 4,
      src: image14,
      description: "Trend",
      containerClass: "flex justify-center py-4",
      class: "h-10",
    },
    {
      id: 5,
      src: image15,
      description: "Brocade",
      containerClass: "flex justify-center",
      class: "h-20",
    },
  ];

  const fourthLow = [
    {
      id: 1,
      src: image16,
      description: "hp",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image17,
      description: "ibm",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 3,
      src: image18,
      description: "mikrotip",
      containerClass: "flex justify-center py-3",
      class: "h-10",
    },
    {
      id: 4,
      src: image19,
      description: "vmware",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 5,
      src: image20,
      description: "arista",
      containerClass: "flex justify-center",
      class: "h-20",
    },
  ];

  const fifthLow = [
    {
      id: 1,
      src: image21,
      description: "savic",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image22,
      description: "Cisco",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 3,
      src: image23,
      description: "Karspersky",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image24,
      description: "Microsoft",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 5,
      src: image25,
      description: "Symantec",
      containerClass: "flex justify-center py-4",
      class: "h-12",
    },
  ];

  const sixthLow = [
    {
      id: 1,
      src: image26,
      description: "huawei",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image27,
      description: "Commvault",
      containerClass: "flex justify-center py-8",
      class: "h-6",
    },
    {
      id: 3,
      src: image28,
      description: "Aruba",
      containerClass: "flex justify-center py-5",
      class: "h-12",
    },
    {
      id: 4,
      src: image29,
      description: "stratuscloud",
      containerClass: "flex justify-center py-7",
      class: "h-8",
    },
    {
      id: 5,
      src: image30,
      description: "Freshworks",
      containerClass: "flex justify-center py-7",
      class: "h-9",
    },
  ];

  const seventh = [
    {
      id: 1,
      src: image31,
      description: "savic",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 2,
      src: image32,
      description: "Cisco",
      containerClass: "flex justify-center py-4",
      class: "h-12",
    },
    {
      id: 3,
      src: image33,
      description: "Karspersky",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image34,
      description: "Microsoft",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 5,
      src: image35,
      description: "Symantec",
      containerClass: "flex justify-center py-4",
      class: "h-12",
    },
  ];

  const eight = [
    {
      id: 1,
      src: image36,
      description: "savic",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image37,
      description: "Cisco",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 3,
      src: image38,
      description: "Karspersky",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image39,
      description: "Microsoft",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 5,
      src: image40,
      description: "Symantec",
      containerClass: "flex justify-center py-6",
      class: "h-8",
    },
  ];

  return (
    <div className="PartnersPage">
      <NavBar />
      <div
        className="p-16"
        style={{
          backgroundImage: `url(${partersBg})`,
          backgroundSize: "100%",
          backgroundPosition: "center",
        }}
      >
        <div className="text p-2 flex justify-center items-center text-white">
          <h1 className="text-white text-[10px] lg:text-[90px] font-extrabold">
            Partners
          </h1>
        </div>
      </div>

      <div className="parnters-container bg-gray-200 py-6">
        <div className="first-low lg:py-4 lg:flex justify-center">
          {firstLow.map((first) => {
            return (
              <div
                key={first.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  borderRadius: "10px",
                  background: "var(--base-white, #FFF)",
                  boxShadow:
                    "0px 4px 4px 0px rgba(35, 40, 105, 0.08), 16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={first.containerClass}>
                  <img
                    src={first.src}
                    alt={first.description}
                    className={first.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="second-low lg:py-4 lg:flex justify-center">
          {secondLow.map((second) => {
            return (
              <div
                key={second.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={second.containerClass}>
                  <img
                    src={second.src}
                    alt={second.description}
                    className={second.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="third-low lg:py-4 lg:flex justify-center">
          {thirdLow.map((third) => {
            return (
              <div
                key={third.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={third.containerClass}>
                  <img
                    src={third.src}
                    alt={third.description}
                    className={third.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="fourth-low lg:py-4 lg:flex justify-center">
          {fourthLow.map((fourth) => {
            return (
              <div
                key={fourth.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={fourth.containerClass}>
                  <img
                    src={fourth.src}
                    alt={fourth.description}
                    className={fourth.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="fifth-low lg:py-4 lg:flex justify-center">
          {fifthLow.map((fifth) => {
            return (
              <div
                key={fifth.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={fifth.containerClass}>
                  <img
                    src={fifth.src}
                    alt={fifth.description}
                    className={fifth.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="sixth-low lg:py-4 lg:flex justify-center">
          {sixthLow.map((sixth) => {
            return (
              <div
                key={sixth.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={sixth.containerClass}>
                  <img
                    src={sixth.src}
                    alt={sixth.description}
                    className={sixth.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="seventh-low lg:py-4 lg:flex justify-center">
          {seventh.map((sixth) => {
            return (
              <div
                key={sixth.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={sixth.containerClass}>
                  <img
                    src={sixth.src}
                    alt={sixth.description}
                    className={sixth.class}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="eighth-low lg:py-4 lg:flex justify-center">
          {eight.map((sixth) => {
            return (
              <div
                key={sixth.id}
                className="bg-white lg:w-2/12 w-[95%] lg:m-4 m-2 my-4 rounded-lg"
                style={{
                  boxShadow:
                    "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                }}
              >
                <div className={sixth.containerClass}>
                  <img
                    src={sixth.src}
                    alt={sixth.description}
                    className={sixth.class}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Partners;