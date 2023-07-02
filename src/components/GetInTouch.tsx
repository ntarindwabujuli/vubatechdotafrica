import React from "react";
import getInTouchImage from "../assets/images/getInTouch.png";

type Props = {};

const GetInTouch = (props: Props) => {
  return (
    <div className="flex flex-wrap my-20 w-[95%] lg:w-[85%] mx-auto gap-y-4">
      <div className="w-full lg:w-1/2 pr-10">
        <div className="flex justify-center p-6 py-20 rounded-[20px] bg-[#DBEAFE] h-full">
          <img
            className="w-full max-w-[660px] h-full max-h-[430px] bg-[#DBEAFE] rounded-[20px]"
            src={getInTouchImage}
            alt="Data Center Image"
          />
        </div>
      </div>
      <div className="w-full lg:w-1/2 pb-4">
        <p className="text-[#2563EB] font-medium">At Vubatech</p>
        <h1 className="text-[#090914] -tracking-[2px] leading-[62px] text-[48px] font-semibold mt-[18px]">
          We Understand your customers with better needs.
        </h1>
        <button
          className="my-[33px] rounded-[50px] p-[16px] text-white font-semibold min-w-[246px]"
          style={{
            background: "#053AAF",
          }}
        >
          <a href="/contactUs">Get in touch</a>
        </button>
        <p className=" font-normal" style={{ color: "rgba(24, 24, 27, 0.75)" }}>
          At Vuba Tech, we have a deep understanding of your customers and their
          evolving needs. We recognize that success in today's competitive
          landscape requires more than just great products or services—it
          demands a comprehensive understanding of your target audience. Our
          expertise lies in deciphering customer behavior, preferences, and pain
          points, allowing us to provide you with invaluable insights that drive
          business growth. With our data-driven approach and cutting-edge
          technologies, we uncover hidden patterns, identify emerging trends,
          and empower you to make informed decisions. Trust Vuba Tech to bridge
          the gap between your business and your customers, ensuring you meet
          their needs with precision and foresight.
        </p>
      </div>
    </div>
  );
};

export default GetInTouch;
