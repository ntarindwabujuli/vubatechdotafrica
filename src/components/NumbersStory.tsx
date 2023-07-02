import React from "react";
import numbersGradient from "../assets/images/numbers-gradient.png";

type Props = {};

const NumbersStory = (props: Props) => {
  return (
    <div className="w-full bg-black my-10">
      <div className="w-[95%] lg:w-[87%] mx-auto flex justify-between items-center flex-col lg:flex-row">
        <div>
          <h1 className="w-full max-w-[625px] text-white text-[80px] font-semibold leading-[100px]">
            Numbers are telling our story
          </h1>
          <p className="mt-[32px] text-[18px] text-[#A1A1AA] max-w-[440px]">
            we let the numbers do the talking. Our commitment to excellence and
            customer satisfaction is reflected in the data we gather from our
            completed projects.
          </p>
        </div>

        <div
          className="lg:w-1/2 p-10 my-10"
          style={{
            backgroundImage: `url(${numbersGradient})`,
            backgroundSize: "140% 100%",
            backgroundPosition: "center",
          }}
        >
          <div
            className="max-w-[425px] h-[533px] rounded-[10px]"
            style={{
              //   border: "1px solid",
              //   borderImageSource:
              //     "linear-gradient(98.24deg,#6DDCFF 0%, #7F60F9 100%)",
              backgroundColor: "rgba(0, 0, 0, 0.7)",
            }}
          >
            <div
              className="pl-[48px] w-full h-1/3 flex flex-col justify-center"
              style={{
                border: "1px solid",
                borderImageSource:
                  "linear-gradient(98.24deg,#6DDCFF 0%, #7F60F9 100%)",
              }}
            >
              <h1 className="text-white text-[60px] leading-[66px] mb-[11px]">
                200+
              </h1>
              <p className="text-[#A1A1AA] text-[18px]">Projects Delivered</p>
            </div>

            <div
              className="pl-[48px] w-full h-1/3 flex flex-col justify-center"
              style={{
                border: "1px solid",
                borderImageSource:
                  "linear-gradient(98.24deg,#6DDCFF 0%, #7F60F9 100%)",
              }}
            >
              <h1 className="text-white text-[60px] leading-[66px] mb-[11px]">
                460+
              </h1>
              <p className="text-[#A1A1AA] text-[18px]">
                Active Customers Rate
              </p>
            </div>

            <div className="pl-[48px] w-full h-1/3 flex flex-col justify-center">
              <h1 className="text-white text-[60px] leading-[66px] mb-[11px]">
                99.99%
              </h1>
              <p className="text-[#A1A1AA] text-[18px]">
                Customer Satisfaction Rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumbersStory;
