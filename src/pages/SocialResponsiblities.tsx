import React from "react";

import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

import responsiblityBg from "@/assets/images/Responsibities/IMAGE.png";

import layer1 from "../assets/images/Responsibities/IMAGE-1.png";
import layer2 from "../assets/images/Responsibities/IMAGE-2.png";

import whyImage from "../assets/images/Responsibities/IMAGE-3.png";

import image1 from "../assets/images/Responsibities/IMAGE-4.png";
import image2 from "../assets/images/Responsibities/IMAGE-5.png";
import image3 from "../assets/images/Responsibities/IMAGE-6.png";
import image4 from "../assets/images/Responsibities/IMAGE-7.png";
import image5 from "../assets/images/Responsibities/IMAGE-8.png";
import image6 from "../assets/images/Responsibities/IMAGE-9.png";

type Props = {};

const SocialResponsiblities = (props: Props) => {
    const projects = [
      {
        id: 1,
        title: "Fair Trade",
        image: image1,
        description:
          "Program",
      },
      {
        id: 2,
        title: "Fair Labor Association®",
        image: image2,
        description:
          "Program",
      },
      {
        id: 3,
        title: "Regenerative Organic Certified™ Programs",
        image: image3,
        description:
          "Program",
      },
      {
        id: 4,
        title: "Migrant Workers",
        image: image4,
        description:
          "Program",
      },
      {
        id: 5,
        title: "How We Work with Factories, Farms and Mills",
        image: image5,
        description:
          "",
      },
      {
        id: 6,
        title: "Living Wage",
        image: image6,
        description:
          "Program",
      },
    ];
    const layers = [        
      {
        id: 1,
        title: "Donation equipment",
        image: layer1,
      },
      {
        id: 2,
        title: "Techinical Worksop",
        image: layer2,
      },
      {
        id: 3,
        title: "2,500+ farmers are part of our Regenerative Organic Certified™ Cotton program.",
        image: "",
        isActive: true,
      },
    ]
  return (
    <div>
        < NavBar />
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
                            style={!layer.isActive ? {
                                backgroundImage: `url(${layer.image})`,
                                backgroundPosition: "center",
                            } : {
                                boxShadow:
                                  "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                            }}
                            
                            className={layer.isActive ? "bg-white h-[400px] w-full py-24 flex flex-col justify-center items-center my-4 lg:w-[25%] " : "bg-white h-[400px] w-full py-24 flex flex-col justify-center items-center my-4 lg:w-[33%]"}
                        >
                            <h1 className={layer.isActive ? "px-8 text-2xl font-thin text-gray-500" : "text-white text-2xl"}>
                                {layer.title}
                            </h1>
                        </div>
                    );
                })}
            </div>
        </div>

        <div className="why flex justify-center mt-4">
            <div className="why-content lg:w-7/12 w-full">
                <h1 className="pb-2 px-2 text-3xl font-normal">
                    Why
                </h1>
                <p className="py-8 px-2">
                Apparel workers are among the lowest-paid employees in the world. Much of the clothing industry has lax social standards that can lead to unsafe working conditions, long hours, low pay, and job discrimination for the workers who are predominantly women. The continual demand for fast fashion exacerbates this problem every day.
                </p>
                <p className="pb-8 px-2">
                But this is not the case across the board. Over the years, Patagonia has built a robust social-responsibility program that analyzes and manages the impacts our business has on the workers and communities in our supply chain. Our goal is to not only minimize harm, but also create a positive benefit for the lives that we touch through our business.
                </p>
                <img src={whyImage} alt="why image" className="pb-8 px-2 w-full" />
            </div>
        </div>

        <div className="where flex justify-center">
            <div className="where-content lg:w-9/12 w-full">
                <h1 className="pb-2 px-2 text-3xl font-normal">
                    Where We Are
                </h1>
                <p className="py-8 px-2 lg:w-8/12">
                Like most clothing companies, we don't make our own products or own any of the factories that do. We partner with other companies across the globe and work closely with them to mitigate the harm we collectively create through the manufacturing of clothes. We hold our suppliers (and ourselves) to the highest environmental and social standards in the industry. We lean on industry tools and standards to manage this process, and when rigorous enough standards don't exist, we create them.
                </p>
                <p className="pb-8 px-2 lg:w-8/12">
                Over the years, we have developed several programs to investigate our impact across our business, from our farms to our stores.
                </p>

            </div>
        </div>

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
                            className="w-full h-[270px] bg-gray-100"
                        />
                        <h1 className="py-[3px] text-[#101828] font-normal text-[15px]">
                            {project.title}
                        </h1>
                        <p className="text-[#667085]">{project.description}</p>
                    </div>
                );
            })}
        </div>

        <Footer />
    </div>
  );
};

export default SocialResponsiblities;
