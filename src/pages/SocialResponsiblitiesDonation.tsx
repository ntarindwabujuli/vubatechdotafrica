import React from "react";

import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

import responsiblityBg from "@/assets/images/Responsibities/donation/bg.png";

import layer1 from "../assets/images/Responsibities/IMAGE-11.png";
import layer2 from "../assets/images/Responsibities/IMAGE-2.png";
import layer3 from "../assets/images/Responsibities/cyber.png";

import whyImage from "../assets/images/Responsibities/donation/IMAGE-4.png";

import image1 from "../assets/images/Responsibities/donation/IMAGE.png";
import image2 from "../assets/images/Responsibities/donation/IMAGE-1.png";
import image3 from "../assets/images/Responsibities/donation/IMAGE-2.png";
import image4 from "../assets/images/Responsibities/donation/IMAGE-3.png";
import image5 from "../assets/images/Responsibities/donation/IMAGE-4.png";
import image6 from "../assets/images/Responsibities/donation/IMAGE-5.png";

type Props = {};

const SocialResponsiblities = (props: Props) => {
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
          {/* <h1 className="pb-2 px-2 text-3xl font-normal">Why</h1> */}
          <p className="py-8 px-2">
            Laptops Donation by Vubatech to Nungamuwa Damsen Central College At
            Vubatech, we believe in empowering individuals and communities
            through the power of technology. As part of our ongoing commitment
            to corporate social responsibility, we are delighted to announce our
            recent initiative to donate laptops to Nungamuwa Damsen Central
            College. Education is the key to unlocking opportunities and shaping
            a brighter future. However, access to technology and digital
            resources remains a challenge for many students, especially in
            underserved communities. Recognizing this need, Vubatech has
            partnered with Nungamuwa Damsen Central College to bridge the
            digital divide and provide students with the tools they need to
            thrive in the digital age.
          </p>
          <p className="pb-8 px-2">
            Through our laptop donation program, we aim to equip students at
            Nungamuwa Damsen Central College with the necessary tools to enhance
            their learning experiences. These laptops will enable students to
            access online educational resources, conduct research, develop
            digital skills, and explore new horizons. By providing these
            essential devices, we hope to empower students and foster a passion
            for learning in a technology-driven world.
          </p>
          <img src={whyImage} alt="why image" className="pb-8 px-2 w-full" />
        </div>
      </div>
      <div className="where flex justify-center">
        <div className="where-content lg:w-9/12 w-full">
          <h1 className="pb-2 px-2 text-3xl font-normal">Where We Are</h1>
          <p className="py-8 px-2 lg:w-8/12">
            We would like to extend our gratitude to the administration and
            staff of Nungamuwa Damsen Central College for their collaboration
            and support throughout this initiative. Their commitment to
            education and the welfare of their students aligns perfectly with
            our mission to make a positive impact on society. We also want to
            express our sincere appreciation to our valued customers and
            partners whose continued support enables us to carry out such
            meaningful initiatives. It is through your trust and patronage that
            we are able to give back to communities and make a difference in the
            lives of individuals.
          </p>
          <p className="pb-8 px-2 lg:w-8/12">
            At Vubatech, we firmly believe in the transformative power of
            education and technology. We are committed to supporting educational
            institutions and empowering students to realize their full
            potential. Through initiatives like the laptop donation to Nungamuwa
            Damsen Central College, we aim to create a more inclusive and
            equitable society where every individual has an equal opportunity to
            succeed. Join us in celebrating this milestone as we embark on a
            journey of transforming lives through technology. Together, we can
            make a lasting impact and shape a brighter future for generations to
            come.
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

export default SocialResponsiblities;
