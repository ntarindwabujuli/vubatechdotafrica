import React from "react";
import image1 from "../assets/images/projects/1.png";
import image2 from "../assets/images/projects/2.png";
import image3 from "../assets/images/projects/3.png";
import image4 from "../assets/images/projects/4.png";
import image5 from "../assets/images/projects/5.png";
import image6 from "../assets/images/projects/6.png";

type Props = {};

const DeliveredProjects = (props: Props) => {
  const projects = [
    {
      id: 1,
      title: "RWANDA INTERNET EXCHANGE POINT(RINEX)DR-DISASTER RECOVERY SITE",
      image: image1,
      description:
        "Overview of the Project, The Project involved Supply, Installation and configuration of, Cisco Routers, Cisco Switches, EMC Hyper Converged Infrastructure at Primary and DR sites, SOPHOS firewalls and JUNIPER DATACENTER SWITCHES",
    },
    {
      id: 2,
      title: "FEDA/AFREXIM BANK -MAIN DATACENTER",
      image: image2,
      description:
        "Overview of the project Involved Supply, Installation Configuration and Training of PALOALTO PAN-PA-460 two Firewall active and Redundancy including HA (High Availability)",
    },
    {
      id: 3,
      title: "DAVIS CAMPUS-AKILAH COLLEGE FOR WOMEN",
      image: image3,
      description:
        "Overview of the project Involved Supply, Installation and Configuration Cisco Meraki Solutions, Including Meraki Firewall, Switches, and Aps , VUBA TECH partnership with Cisco Systems across a wide range of IT networking projects",
    },
    {
      id: 4,
      title: "UNGUKA BANK",
      image: image4,
      description:
        "Overview of the project Involved Supply, Installation and Configuration of Windows Servers",
    },
    {
      id: 5,
      title: "BANK OF CEYLON",
      image: image5,
      description:
        "Bank of Ceylon is the biggest bank in Sri Lanka Overview of the project Involved Supply Installation and Configuration of Local Area Networks, FIBER Network Installation and the Security systems for 170 Branches across the country",
    },
    {
      id: 6,
      title: "GIZ MALAWI",
      image: image6,
      description:
        "Overview of the project Involved Supply and Installation of ICT Equipment for Various Project",
    },
  ];
  return (
    <div className="pb-10">
      <h1 className="text-black py-[44px] text-center font-bold text-[42px]">
        Delivered Projects
      </h1>
      <div className="mt-[30px] flex flex-wrap w-[95%] lg:w-[87%] mx-auto justify-around gap-y-[26px]">
        {projects.map((project) => {
          return (
            <div
              key={project.id}
              className="bg-white p-[24px] pb-[32px] w-full lg:w-[30%]"
              style={{
                boxShadow:
                  "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
              }}
            >
              <img
                src={project.image}
                alt=""
                className="w-full h-[240px] bg-gray-100"
              />
              <h1 className="py-[32px] text-[#101828] font-bold text-[18px]">
                {project.title}
              </h1>
              <p className="text-[#667085]">{project.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DeliveredProjects;
