import React from "react";
import aboutImage from "../assets/images/about-1.png";

type Props = {};

const AboutUs = (props: Props) => {
  return (
    <div className="">
      <h1 className="text-black py-[44px] text-center font-bold text-[42px]">
        Welcome
      </h1>
      <p className="w-full max-w-[900px] text-center text-black mx-auto font-light">
        At VubaTech, we are a premier IT service provider specializing in
        delivering cutting-edge solutions tailored to meet the unique needs of
        businesses worldwide. Our comprehensive range of services includes IT
        outsourcing, ERP solutions, cloud migration, and cyber management
        services.
      </p>

      <div className="flex flex-wrap my-20 w-[95%] lg:w-[85%] mx-auto gap-y-4">
        <div className="w-full lg:w-1/2 pr-10">
          <img
            className="w-full max-w-[660px] h-full max-h-[485px] bg-[#DBEAFE] rounded-[20px]"
            src={aboutImage}
            alt="Data Center Image"
          />
        </div>
        <div className="w-full lg:w-1/2 border-b border-[#CBD5E1] pb-4">
          <p className="text-[#64748B] font-medium">About us</p>
          <h1 className="text-[#090914] -tracking-[2px] leading-[62px] text-[52px] font-semibold mt-[7px] mb-[31px]">
            Give Your Stress wings and Let it Fly Away Will Take Care of Your
            Needs
          </h1>
          <p
            className=" font-normal"
            style={{ color: "rgba(24, 24, 27, 0.75)" }}
          >
            Vuba Technologies Limited is a leading multi-product and
            multi-division system Integration & Software Company operating in
            Africa, Asia and USA has provided support and system implementations
            to companies across Five African Countries in East and Southern
            African continent. We have physical offices in Bangladesh, USA,
            Rwanda & Malawi, Also planning to expand the footprint into DRC,
            Burundi and Zambia before end of 2024.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
