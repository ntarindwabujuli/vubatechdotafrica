import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import DeliveredProjects from "@/components/DeliveredProjects";

import projectBg from "../assets/images/projects.png";
import image7 from "../assets/images/projects/4.png";
import image8 from "../assets/images/projects/5.png";
import image9 from "../assets/images/projects/6.png";

const Projects = () => {
    const moreProjects = [
        {
            id: 1,
            title: "NGALI HOLDING",
            image: image7,
            description:
              "Overview of the project Involved Supply and installation of Windows Servers and various Software Licenses",
          },
          {
            id: 2,
            title: "WATER FOR PEOPLE",
            image: image8,
            description:
              "Overview of the project involved Supply and Installation of Ubiquity APs for various sites",
          },
          {
            id: 3,
            title: "INDIAN EMBASSY OF MALAWI",
            image: image9,
            description:
              "This Project involved Supply and Installation of Various IT equipment",
          }
    ]
  return (
    <div className="ProjectsPage">
      <NavBar />
        
        <div className="h-[279px] w-full relative">
          <img
            src={projectBg}
            alt=""
            className="w-full h-full object-fit"
          ></img>
          <div className="absolute left-0 top-0 w-full h-full flex items-center justify-center">
            <h1 className="text-white text-[50px] lg:text-[90px] font-extrabold">
              Projects
            </h1>
          </div>
        </div>
      <DeliveredProjects />
      
      <div className="mt-[30px] flex flex-wrap w-[95%] lg:w-[87%] mx-auto justify-around gap-y-[26px]">
        {moreProjects.map((project) => {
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
      <Footer />
    </div>
  );
};

export default Projects;