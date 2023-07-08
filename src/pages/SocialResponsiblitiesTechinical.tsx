import React from "react";

import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

import responsiblityBg from "@/assets/images/Responsibities/technical/IMAGE.png";

import layer1 from "../assets/images/Responsibities/IMAGE-1.png";
import layer2 from "../assets/images/Responsibities/IMAGE-10.png";
import layer3 from "../assets/images/Responsibities/cyber.png";

import whyImage from "../assets/images/Responsibities/technical/IMAGE-1.png";

import image1 from "../assets/images/Responsibities/technical/IMAGE-2.png";
import image2 from "../assets/images/Responsibities/technical/IMAGE-3.png";
import image3 from "../assets/images/Responsibities/technical/IMAGE-4.png";
import image4 from "../assets/images/Responsibities/technical/IMAGE-5.png";
import image5 from "../assets/images/Responsibities/technical/IMAGE-6.png";
import image6 from "../assets/images/Responsibities/technical/IMAGE-7.png";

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
      link: "/csrdonations",
    },
    {
      id: 2,
      title: "Techinical Worksop",
      image: layer2,
      link: "/csrworkshop",
    },
    {
      id: 3,
      title: "Rwanda Cyber Security",
      image: layer3,
      isActive: false,
      link: "/csr",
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
            At Vubatech, we understand the importance of fostering innovation
            and nurturing the next generation of technology enthusiasts. As part
            of our commitment to promoting technological literacy and skills
            development, we are proud to organize and sponsor technical
            workshops in various communities.
          </p>
          <p className="pb-8 px-2">
            Our technical workshops are designed to provide hands-on learning
            experiences and expose participants to the latest advancements in
            technology. These workshops cover a wide range of topics, including
            coding, robotics, artificial intelligence, cybersecurity, and more.
            By equipping participants with practical skills and knowledge, we
            aim to empower them to become active contributors in the digital
            age. Through our workshops, participants have the opportunity to
            engage with industry experts and experienced professionals who share
            their expertise and insights. This interaction not only enhances
            technical skills but also inspires creativity and encourages
            participants to think critically and solve real-world problems.
          </p>
          <img src={whyImage} alt="why image" className="pb-8 px-2 w-full" />
        </div>
      </div>
      <div className="where flex justify-center">
        <div className="where-content lg:w-9/12 w-full">
          <h1 className="pb-2 px-2 text-3xl font-normal">Where We Are</h1>
          <p className="py-8 px-2 lg:w-8/12">
            We believe in the power of collaboration and strive to create an
            inclusive environment where participants can network and learn from
            one another. By fostering a sense of community, we aim to build a
            support network for future innovators, enabling them to connect,
            share ideas, and collaborate on projects that can drive positive
            change.
          </p>
          <p className="pb-8 px-2 lg:w-8/12">
            Our technical workshops are open to students, educators, and anyone
            with a passion for technology. We actively seek partnerships with
            educational institutions, community organizations, and corporate
            entities to ensure the workshops reach a wide audience and make a
            lasting impact.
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
