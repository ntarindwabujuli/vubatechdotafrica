import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import React from "react";
import expertizeImagr from "@/assets/images/expertise.png";

type Props = {};

const Expertize = (props: Props) => {
  const expertizeData = [
    {
      id: 1,
      title: "Data Center / Enterprise Infrastructure Solutions",
      description:
        "VubaTech has vast expertise in deploying mission-critical Server and Storage infrastructures for customers in East Africa. We continue to deploy and support large infrastructure projects for leading businesses across East Africa.",
    },
    {
      id: 2,
      title: "Data Center / Enterprise Networking and Infrastructure Cabling",
      description:
        "The rush of cloud computing, virtualization, and mobility has created unforeseen network problems within organizations.",
    },
    {
      id: 3,
      title: "Data Center / Enterprise Security",
      description:
        "Access to information is key and consumerisation of IT is pushing limits of access to information. As a 21st century human being we want access to information anytime, anywhere, on any device, and on the device of our choice. Security is therefore paramount.",
    },
    ,
    {
      id: 4,
      title: "Personal Computing & Office Automation Solutions",
      description:
        "Information Technology in true sense is a combination of Applications, Data and ICT Infrastructure. Infrastructure provides the necessary vehicle while data creates the necessary knowledge repository, Applications provide necessary business drivers to help achieve results expected.",
    },
    ,
    {
      id: 5,
      title: "Banking & Payment Solutions",
      description:
        "VubaTech has vast expertise in deploying mission-critical Server and Storage infrastructures for customers in East Africa. We continue to deploy and support large infrastructure projects for leading businesses across East Africa.",
    },
    ,
    {
      id: 6,
      title:
        "Unified Communications, Collaborations & Contact Center Solutions.",
      description:
        "Communication is key. Interaction with fellow colleagues, friends, and family are driven through ever-evolving communication and collaboration technologies. Today, businesses are able to make decisions faster and be more agile through collaboration.",
    },
    ,
    {
      id: 7,
      title: "Business Applications",
      description:
        "Any organization needs to ensure that critical IT systems are always available to support core business functions. The multitude of business and operational challenges keeps increasing year to year driven by complex regulations, increased service demands and overflowing cost pressures. Information Technology becomes the platform for success in organizations of all sizes, services and support needs are changing.",
    },
    ,
    {
      id: 8,
      title: "Cloud Services",
      description:
        "The Banking Sector in the East African region is faced with numerous challenges including a technology gap between the bank and the customer. VubaTech’s solutions leverages this opportunity to bridge the gap between customer and bank.",
    },
  ];
  return (
    <div className="">
      <NavBar />
      <div className="h-[279px] w-full relative">
        <img
          src={expertizeImagr}
          alt=""
          className="w-full h-full object-fit"
        ></img>
        <div className="absolute left-0 top-0 w-full h-full flex items-center justify-center">
          <h1 className="text-white text-[50px] lg:text-[90px] font-extrabold">
            Expertize
          </h1>
        </div>
      </div>
      <div className="flex flex-wrap px-4 lg:px-0">
        {expertizeData.map((expertizeItem) => {
          return (
            <div
              key={expertizeItem?.id}
              className="expertize-item w-full lg:w-1/2 min-h-[514px] flex justify-end items-end bg-white relative"
            >
              <h1
                className="absolute left-2 lg:left-[105px] top-[28px] text-[250px] leading-[300px] font-normal border-[4px] border-transparent expertize-number"
                // style={{ color: "" }}
              >
                {expertizeItem?.id.toString().padStart(2, "0")}
              </h1>
              <div className="mr-[52px] mb-[46px] w-full max-w-[516px]">
                <h1 className="text-[#085F9E] text-[40px] leading-[50px] font-bold min-h-[150px] text-title">
                  {expertizeItem?.title}
                </h1>
                <p className="text-[#747474] text-[15px] font-normal leading-[18px] min-h-[127px] mt-4 text-description">
                  {expertizeItem?.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <Footer />
    </div>
  );
};

export default Expertize;
