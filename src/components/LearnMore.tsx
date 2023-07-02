import React from "react";

type Props = {};

const LearnMore = (props: Props) => {
  return (
    <div className="my-[193px]">
      <div className="w-[95%] lg:w-[80%] flex flex-col lg:flex-row mx-auto gap-y-4">
        <div className="lg:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-[#1E1B1B] font-extrabold text-[58px] leading-[76px] max-w-[520px] mb-[16px]">
              We follow a clear process to help you out.
            </h1>
            <p className="text-[#1E1B1B] font-semibold max-w-[437px]">
              we believe in a structured approach to meet your needs. Our
              meticulous process ensures a comprehensive understanding of your
              requirements, allowing us to deliver tailored solutions that
              exceed your expectations.
            </p>
          </div>
          <div>
            <button
              className="rounded-[12px] py-[16px] px-[40px] text-white font-semibold mt-4"
              style={{ backgroundColor: "#1898E0" }}
            >
              Learn more
            </button>
          </div>
        </div>

        <div className="lg:w-1/2 space-y-[20px]">
          <div className="flex gap-[24px] lg:pl-20 mx-auto">
            <div className="flex flex-col gap-2 items-center">
              <div className="bg-[#44B0FF] w-[72px] h-[72px] flex items-center justify-center rounded-full relative">
                <p className="text-white font-bold text-[32px] leading-[24px]">
                  01
                </p>
                <div
                  className="absolute w-[42px] h-[42px] rounded-full -bottom-[21px]"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.24)" }}
                ></div>
              </div>
              <div className="h-[71px] w-1 border-r-[4px] border-dashed border-[#FF6433]"></div>
            </div>
            <div className="max-w-[427px]">
              <h1 className="text-[#1E1B1B] -leading-[0.03em] text-[32px] font-bold mb-[8px]">
                Get a Quote
              </h1>
              <p className="text-[#1E1B1B] font-semibold text-[18px] opacity-70">
                Discover competitive pricing and tailored solutions for your
                project, empowering you to make informed decisions and achieve
                your goals.
              </p>
            </div>
          </div>

          <div className="flex gap-[24px] lg:pl-20 mx-auto">
            <div className="flex flex-col gap-2 items-center">
              <div className="bg-[#44B0FF] w-[72px] h-[72px] flex items-center justify-center rounded-full relative">
                <p className="text-white font-bold text-[32px] leading-[24px]">
                  02
                </p>
                <div
                  className="absolute w-[42px] h-[42px] rounded-full -bottom-[21px]"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.24)" }}
                ></div>
              </div>
              <div className="h-[71px] w-1 border-r-[4px] border-dashed border-[#FF6433]"></div>
            </div>
            <div className="max-w-[427px]">
              <h1 className="text-[#1E1B1B] -leading-[0.03em] text-[32px] font-bold mb-[8px]">
                Book an Appointment
              </h1>
              <p className="text-[#1E1B1B] font-semibold text-[18px] opacity-70">
                Seamlessly schedule a convenient time slot, allowing our experts
                to provide personalized guidance and support to address your
                specific needs and ensure a productive engagement.
              </p>
            </div>
          </div>

          <div className="flex gap-[24px] lg:pl-20 mx-auto">
            <div className="flex flex-col gap-2 items-center">
              <div className="bg-[#44B0FF] w-[72px] h-[72px] flex items-center justify-center rounded-full relative">
                <p className="text-white font-bold text-[32px] leading-[24px]">
                  03
                </p>
                <div
                  className="absolute w-[42px] h-[42px] rounded-full -bottom-[21px]"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.24)" }}
                ></div>
              </div>
            </div>
            <div className="max-w-[427px]">
              <h1 className="text-[#1E1B1B] -leading-[0.03em] text-[32px] font-bold mb-[8px]">
                Get your Service Done
              </h1>
              <p className="text-[#1E1B1B] font-semibold text-[18px] opacity-70">
                Experience hassle-free and reliable service delivery, as our
                dedicated team efficiently handles your project from start to
                finish, providing top-notch quality and peace of mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnMore;
