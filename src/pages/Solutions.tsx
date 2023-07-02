import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

import endPointsBg from "../assets/images/Solutions/s960_Data-Center_GovUK 1 (1).png";

import image1 from "../assets/images/Solutions/image (1).png";
import image2 from "../assets/images/Solutions/image (1).png";
import image3 from "../assets/images/Solutions/image (2).png";

import image4 from "../assets/images/Solutions/image (3).png";
import image5 from "../assets/images/Solutions/image (4).png";
import image6 from "../assets/images/Solutions/image (5).png";

import image7 from "../assets/images/Solutions/image (6).png";
import image8 from "../assets/images/Solutions/image (1).png";
import image9 from "../assets/images/Solutions/image (1).png";

const Solutions = () => {
    const softwareSolutions = [
        {
            id: 1,
            title: "PeoplesHR Cloud",
            image: image1,
            description:
              "PeoplesHR Cloud is a cloud-based HR management software designed to simplify and streamline HR processes. It offers a range of features such as employee data management, leave and attendance tracking, performance management, recruitment, and payroll management.",
          },
          {
            id: 2,
            title: "PeoplesHR Cloud",
            image: image2,
            description:
              "We bring to you a comprehensive intelligence security system to protect your entrance security, including People Inspection, Freight Inspection and Vehicle Inspection.",
          },
          {
            id: 3,
            title: "PeoplesHR Cloud",
            image: image3,
            description:
              "We bring to you a comprehensive intelligence security system to protect your entrance security, including People Inspection, Freight Inspection and Vehicle Inspection.",
          }
    ];

    const atmAndBankingSolutions = [
        {
            id: 1,
            title: "PeoplesHR Cloud",
            image: image4,
            description:
              "We bring to you a comprehensive intelligence security system to protect your entrance security, including People Inspection, Freight Inspection and Vehicle Inspection.",
          },
          {
            id: 2,
            title: "PeoplesHR Cloud",
            image: image5,
            description:
              "We bring to you a comprehensive intelligence security system to protect your entrance security, including People Inspection, Freight Inspection and Vehicle Inspection.",
          },
          {
            id: 3,
            title: "PeoplesHR Cloud",
            image: image6,
            description:
              "We bring to you a comprehensive intelligence security system to protect your entrance security, including People Inspection, Freight Inspection and Vehicle Inspection.",
          }
    ];

    const endPointSolutions = [
        {
            id: 1,
            title: "Karspersky Enpoint Security Cloud Plus",
            image: image7,
            description:
              "Kaspersky Endpoint Security Cloud Plus is a robust cybersecurity solution for businesses, offering advanced protection against malware, ransomware, and phishing attacks.",
          },
          {
            id: 2,
            title: "PeoplesHR Cloud",
            image: image8,
            description:
              "PeoplesHR Cloud is a cloud-based HR management software designed to simplify and streamline HR processes. It offers a range of features such as employee data management, leave and attendance tracking, performance management, recruitment, and payroll management.",
          },
          {
            id: 3,
            title: "PeoplesHR Cloud",
            image: image9,
            description:
              "We bring to you a comprehensive intelligence security system to protect your entrance security, including People Inspection, Freight Inspection and Vehicle Inspection.",
          }
    ];
  return (
    <div className="endPointssPage">
      <NavBar />
        
        <div className="h-[279px] w-full relative">
          <img
            src={endPointsBg}
            alt=""
            className="w-full h-full object-fit"
          ></img>
          <div className="absolute left-0 top-0 w-full h-full flex items-center justify-center">
            <h1 className="text-white text-[50px] lg:text-[90px] font-extrabold">
              Solutions
            </h1>
          </div>
        </div>
        <div className="secondNav flex justify-center py-1">
            <div className="w-2/12"></div>
            <div className="lg:w-7/12 p-4 py-2">
                <ul className="lg:flex hidden justify-between text-[#006EBE]">
                    <li className="text-md font-normal linear hover:bg-blue-700 text-white font-bold py-2 px-12 rounded-[6px] text-sm font-normal">
                    {" "}
                        <a href="#softwares">Software Solutions</a>{" "}
                    </li>
                    <li className="px-2 py-2 text-md font-normal">
                    {" "}
                        <a href="#atmAndBankings">ATM and Banking</a>{" "}
                    </li>
                    <li className="px-2 py-2 text-md font-normal">
                    {" "}
                        <a href="#endpoints">EndPoint Devices</a>{" "}
                    </li>
                </ul>
            </div>
            <div className="w-2/12"></div>

        </div>

        <div className="bg-[#F1F6FB] pb-8">
            <div className="softwares-container" id="softwares">      
                <h1 className="text-black py-[20px] text-center font-bold text-[32px]">
                    Software Solutions
                </h1>     
                <div className="my-[30px] flex flex-wrap w-[95%] lg:w-[87%] mx-auto justify-around gap-y-[26px]">
                    {softwareSolutions.map((softwares) => {
                        return (
                            <div
                                key={softwares.id}
                                className="bg-white p-[20px] pb-[22px] w-full lg:w-[30%] rounded-[13px]"
                                style={{
                                boxShadow:
                                    "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                                }}
                            >
                                <img
                                    src={softwares.image}
                                    alt=""
                                    className="w-full h-[190px] bg-gray-100 rounded-[13px]"
                                />
                                <h3 className="py-[12px] text-[#101828] font-bold text-[15px]">
                                    {softwares.title}
                                </h3>
                                <p className="text-[#090914AD] text-[16px]">{softwares.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div> 

            <div className="atmAndBankings-container" id="atmAndBankings">      
                <h1 className="text-black py-[20px] text-center font-bold text-[32px]">
                    ATM and Bankings
                </h1>     
                <div className="my-[30px] flex flex-wrap w-[95%] lg:w-[87%] mx-auto justify-around gap-y-[26px]">
                    {atmAndBankingSolutions.map((atmAndBankings) => {
                        return (
                            <div
                                key={atmAndBankings.id}
                                className="bg-white p-[10px] pb-[22px] w-full lg:w-[30%] rounded-[13px]"
                                style={{
                                boxShadow:
                                    "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                                }}
                            >
                                <img
                                    src={atmAndBankings.image}
                                    alt=""
                                    className="w-full h-[190px] bg-gray-100 rounded-[13px]"
                                />
                                <h3 className="py-[12px] text-[#101828] font-bold text-[15px]">
                                    {atmAndBankings.title}
                                </h3>
                                <p className="text-[#090914AD] text-[16px]">{atmAndBankings.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div> 

            <div className="endpoints-container" id="endpoints">      
                <h1 className="text-black py-[20px] text-center font-bold text-[32px]">
                    End point Solutions
                </h1>     
                <div className="my-[30px] flex flex-wrap w-[95%] lg:w-[87%] mx-auto justify-around gap-y-[26px]">
                    {endPointSolutions.map((endPoints) => {
                        return (
                            <div
                                key={endPoints.id}
                                className="bg-white p-[10px] pb-[22px] w-full lg:w-[30%] rounded-[13px]"
                                style={{
                                boxShadow:
                                    "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                                }}
                            >
                                <img
                                    src={endPoints.image}
                                    alt=""
                                    className="w-full h-[190px] bg-gray-100 rounded-[13px]"
                                />
                                <h3 className="py-[12px] text-[#101828] font-bold text-[15px]">
                                    {endPoints.title}
                                </h3>
                                <p className="text-[#090914AD] text-[16px]">{endPoints.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div> 
        </div>
 
        <Footer />
    </div>
  );
};

export default Solutions;