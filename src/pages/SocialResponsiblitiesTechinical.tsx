import React from "react";

import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

import responsiblityBg from "@/assets/images/Responsibities/IMAGE.png";

import layer1 from "../assets/images/Responsibities/IMAGE-1.png";
import layer2 from "../assets/images/Responsibities/IMAGE-10.png";
import layer3 from "../assets/images/Responsibities/cyber.png";

import whyImage from "../assets/images/Responsibities/IMAGE-3.png";

import image1 from "../assets/images/Responsibities/IMAGE-4.png";
import image2 from "../assets/images/Responsibities/IMAGE-5.png";
import image3 from "../assets/images/Responsibities/IMAGE-6.png";
import image4 from "../assets/images/Responsibities/IMAGE-7.png";
import image5 from "../assets/images/Responsibities/IMAGE-8.png";
import image6 from "../assets/images/Responsibities/IMAGE-9.png";

type Props = {};

const SocialResponsiblitiesTechinical = (props: Props) => {
  const projects = [
    {
      id: 1,
      // title: "Fair Trade",
      image: image1,
      // description: "Program",
    },
    {
      id: 2,
      // title: "Fair Labor Association®",
      image: image2,
      // description: "Program",
    },
    {
      id: 3,
      // title: "Regenerative Organic Certified™ Programs",
      image: image3,
      // description: "Program",
    },
    {
      id: 4,
      // title: "Migrant Workers",
      image: image4,
      // description: "Program",
    },
    {
      id: 5,
      // title: "How We Work with Factories, Farms and Mills",
      image: image5,
      description: "",
    },
    {
      id: 6,
      // title: "Living Wage",
      image: image6,
      // description: "Program",
    },
  ];
  const layers = [
    {
      id: 1,
      title: "Donation equipment",
      image: layer1,
      link: "/csrdonations"
    },
    {
      id: 2,
      title: "Techinical Worksop",
      image: layer2,
      link: "/csrworkshop"
    },
    {
      id: 3,
      title: "Rwanda Cyber Security",
      image: layer3,
      isActive: false,
      link: "/csr"
    },
  ];
  return (
    <div>
      <NavBar />
      <div
        style={{
          backgroundImage: `url(${responsiblityBg})`,
        }}
        className={
          "home min-h-[90vh] w-full py-24 flex flex-col justify-center items-center pb-20"
        }
      >
        <h1 className="text-transparent bg-gradient-to-r text-white  bg-clip-text text-[30px] lg:text-[80px] font-extrabold text-center mb-[50px] max-w-[85%]">
          Social <br />
          Responsiblity
        </h1>
      </div>
      <div className="bg-[#F5F5F5]">
        <h1 className="lg:px-20 lg:pt-[30px] pt-2 px-4 text-4xl text-[#09568D] font-medium">
          Our Progress <br /> This Season
        </h1>
        <div className="lg:px-16 px-4 py-[30px] flex flex-wrap mx-auto justify-around gap-y-[2px]">
          {layers.map((layer) => {
            return (
              <div
                key={layer.id}
                style={
                  !layer.isActive
                    ? {
                        backgroundImage: `url(${layer.image})`,
                        backgroundPosition: "center",
                      }
                    : {
                        boxShadow:
                          "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                      }
                }
                className={
                  layer.isActive
                    ? "bg-white h-[400px] w-full py-24 flex flex-col justify-center items-center my-4 lg:w-[25%] "
                    : "bg-white h-[400px] w-full py-24 flex flex-col justify-center items-center my-4 lg:w-[33%]"
                }
              >
                <h1
                  className={
                    layer.isActive
                      ? "px-8 text-2xl font-thin text-gray-500"
                      : "text-white text-2xl"
                  }
                >
                  <a href={layer.link}>{layer.title}</a>
                </h1>
              </div>
            );
          })}
        </div>
      </div>
      <div className="why flex justify-center mt-4">
        <div className="why-content lg:w-7/12 w-full">
          <h1 className="pb-2 px-2 text-3xl font-normal">Why</h1>
          <p className="py-8 px-2">
            With technology becoming increasingly pervasive, it is disconcerting
            that only a minority of individuals possess the knowledge to protect
            themselves against cyber-attacks. Research conducted in 2022 reveals
            that a staggering 90% of businesses operating in Africa lack
            adequate protection against such threats.
          </p>
          <p className="pb-8 px-2">
            As a result, South African companies suffer losses of $570 million
            annually, Nigerian companies lose $500 million, and Kenyan companies
            lose $36 million due to inadequate cyber security measures. During a
            recent training session held on June 8, 2023, for IT staff working
            in banks and financial institutions in collaboration with Vuba
            Technologies, Srimal Shamida, the Managing Director of Vuba Tech in
            Rwanda, emphasized the critical importance of protecting sensitive
            banking information.
          </p>
          <img src={whyImage} alt="why image" className="pb-8 px-2 w-full" />
        </div>
      </div>
      <div className="where flex justify-center">
        <div className="where-content lg:w-9/12 w-full">
          <h1 className="pb-2 px-2 text-3xl font-normal">Where We Are</h1>
          <p className="py-8 px-2 lg:w-8/12">
            Shamida asserts that by training their employees, banks can
            effectively mitigate cyber risks and fortify their security
            measures. "We have observed that some IT managers are unfamiliar
            with the latest techniques for preventing cyber-attacks or lack
            awareness of how they manifest. Our aim is to alleviate these
            concerns for our clients, enabling them to operate confidently and
            adopt secure technology practices," stated Shamida. Shamida further
            explained, "There are individuals with academic degrees but possess
            limited technological skills. Therefore, we are equipping them with
            practical skills to enhance their expertise in this field." Cyber
            security expert, Abel Lawrence, emphasized the need for continuous
            education to ensure a comprehensive understanding of the latest
            technologies. Lawrence insists that staying updated with
            technological advancements should be accompanied by selecting
            appropriate security measures to safeguard sensitive data.
          </p>
          <p className="pb-8 px-2 lg:w-8/12">
            "Hackers frequently target large corporations that house vital
            information. Therefore, these institutions must implement advanced
            protective measures," emphasized Lawrence. "They must establish
            robust infrastructures, employ the most effective security
            solutions, and recruit competent staff, as banks often face internal
            fraud from current or former employees." The specialized security
            system utilized in this training program is known as Palo Alto,
            which the participants believe will significantly enhance the
            operational efficiency of their respective companies. Rwanyenieri
            Jackson, an employee at the Bank of Kigali, expressed his
            appreciation for the training, stating that it equips him with the
            necessary skills to prevent cyber-attacks effectively. "Palo Alto
            incorporates cutting-edge technology that detects and thwarts
            fraudulent attempts to breach our systems," shared Jackson. "While I
            was already familiar with its usage, the training provided me with
            valuable insights into new features. I intend to apply these newly
            acquired skills to bolster our defenses." Research indicates that
            60% of small businesses are forced to shut down within six months
            after experiencing cyber-attack. The biannual training sessions
            offered by Vuba Technologies empower employees of partnering
            companies to adapt to the latest technological advancements,
            enabling them to effectively counter cyber threats.
          </p>
        </div>
      </div>
      ...
      <div className="mt-[30px] flex flex-wrap w-[95%] lg:w-9/12 mx-auto justify-around gap-y-[2px]">
        {projects.map((project) => {
          return (
            <div
              key={project.id}
              className="bg-white p-[2px] pb-[32px] w-full lg:w-[30%]"
            >
              <img
                src={project.image}
                alt=""
                className="w-full h-[270px] bg-gray-100 object-cover"
              />
              <h1 className="py-[3px] text-[#101828] font-normal text-[15px]">
                {/* {project.title} */}
              </h1>
              <p className="text-[#667085]">{project.description}</p>
            </div>
          );
        })}
      </div>
      ...
      <Footer />
    </div>
  );
};

export default SocialResponsiblitiesTechinical;
