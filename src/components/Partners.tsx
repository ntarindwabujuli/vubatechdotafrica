import prevSlideIcon from "../assets/icons/prev.png";
import nextSlideIcon from "../assets/icons/next.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";

import image1 from "../assets/images/partners/IBM_logo 1.png";
import image2 from "../assets/images/partners/Sophos-Intercept-X 1.png";
import image3 from "../assets/images/partners/Dell_Logo.png";
import image4 from "../assets/images/partners/d3logosq 1.png";
import image5 from "../assets/images/partners/JUNIPPER.png";

import image6 from "../assets/images/partners/apc-logo 1.png";
import image7 from "../assets/images/partners/Lenovo_logo_2015.png";
import image8 from "../assets/images/partners/1280px-Avaya_Logo.png";
import image9 from "../assets/images/partners/McAfee-Logo 1.png";
import image10 from "../assets/images/partners/Oracle-logo.png";

import image11 from "../assets/images/partners/Fortinet_logo.png";
import image12 from "../assets/images/partners/Broadcom_Ltd_Logo.png";
import image13 from "../assets/images/partners/Adobe-Logo-2017.png";
import image14 from "../assets/images/partners/Trend-Micro-Logo.png";
import image15 from "../assets/images/partners/Brocade-Logo 1.png";

import image16 from "../assets/images/partners/HP-Logo 1.png";
import image17 from "../assets/images/partners/IBM-57502b16 1.png";
import image18 from "../assets/images/partners/Mikrotik_logo.png";
import image19 from "../assets/images/partners/Vmware.png";
import image20 from "../assets/images/partners/Arista-Logo 1.png";

import image21 from "../assets/images/partners/savic-technologies-logo 1.png";
import image22 from "../assets/images/partners/Cisco-Symbol.png";
import image23 from "../assets/images/partners/gebig 1.png";
import image24 from "../assets/images/partners/Microsoft_logo_(2012).png";
import image25 from "../assets/images/partners/Symantec_logo10.png";

import image26 from "../assets/images/partners/huawei_logo_icon_170010 1.png";
import image27 from "../assets/images/partners/Commvault_logo_2019 1.png";
import image28 from "../assets/images/partners/Aruba_Networks_logo 1.png";
import image29 from "../assets/images/partners/stratuscloud-logo.png";
import image30 from "../assets/images/partners/Freshworks_Logo.png";
import { useState } from "react";

const Partners = () => {
  const firstRow = [
    {
      id: 1,
      src: image1,
      description: "IBM",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 2,
      src: image2,
      description: "SOPHOS",
      containerClass: "flex justify-center",
      class: "h-20",
    },
    {
      id: 3,
      src: image3,
      description: "DELL",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image4,
      description: "D3",
      containerClass: "flex justify-center py-4",
      class: "h-12",
    },
    {
      id: 5,
      src: image5,
      description: "Juniper",
      containerClass: "flex justify-center py-6",
      class: "h-8",
    },
  ];

  const secondRow = [
    {
      id: 1,
      src: image6,
      description: "APC",
      containerClass: "flex justify-center",
      class: "w-20 h-20",
    },
    {
      id: 2,
      src: image7,
      description: "Lenovo",
      containerClass: "flex justify-center py-6",
      class: "w-24 h-6",
    },
    {
      id: 3,
      src: image8,
      description: "Avaya",
      containerClass: "flex justify-center py-5",
      class: "h-8",
    },
    {
      id: 4,
      src: image9,
      description: "MCfee",
      containerClass: "flex justify-center",
      class: "h-20",
    },
    {
      id: 5,
      src: image10,
      description: "Oracle",
      containerClass: "flex justify-center",
      class: "h-20",
    },
  ];

  const thirdRow = [
    {
      id: 1,
      src: image11,
      description: "Fortinet",
      containerClass: "flex justify-center py-7",
      class: "w-30 h-5",
    },
    {
      id: 2,
      src: image12,
      description: "Broadcom",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 3,
      src: image13,
      description: "Adobe",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 4,
      src: image14,
      description: "Trend",
      containerClass: "flex justify-center py-4",
      class: "h-10",
    },
    {
      id: 5,
      src: image15,
      description: "Brocade",
      containerClass: "flex justify-center",
      class: "h-20",
    },
  ];

  const fourthRow = [
    {
      id: 1,
      src: image16,
      description: "hp",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image17,
      description: "ibm",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 3,
      src: image18,
      description: "mikrotip",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image19,
      description: "vmware",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 5,
      src: image20,
      description: "arista",
      containerClass: "flex justify-center",
      class: "h-20",
    },
  ];

  const fifthRow = [
    {
      id: 1,
      src: image21,
      description: "savic",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image22,
      description: "Cisco",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 3,
      src: image23,
      description: "gebig",
      containerClass: "flex justify-center py-5",
      class: "h-10",
    },
    {
      id: 4,
      src: image24,
      description: "Microsoft",
      containerClass: "flex justify-center py-7",
      class: "h-6",
    },
    {
      id: 5,
      src: image25,
      description: "Symantec",
      containerClass: "flex justify-center py-4",
      class: "h-12",
    },
  ];

  const sixthRow = [
    {
      id: 1,
      src: image26,
      description: "huawei",
      containerClass: "flex justify-center py-2",
      class: "h-16",
    },
    {
      id: 2,
      src: image27,
      description: "Commvault",
      containerClass: "flex justify-center py-8",
      class: "h-6",
    },
    {
      id: 3,
      src: image28,
      description: "Aruba",
      containerClass: "flex justify-center py-5",
      class: "h-12",
    },
    {
      id: 4,
      src: image29,
      description: "stratuscloud",
      containerClass: "flex justify-center py-7",
      class: "h-8",
    },
    {
      id: 5,
      src: image30,
      description: "Freshworks",
      containerClass: "flex justify-center py-7",
      class: "h-9",
    },
  ];

  const allFirstRows: any[] = [...firstRow, ...secondRow, ...thirdRow];

  const allSecondRows: any[] = [...fourthRow, ...fifthRow, ...sixthRow];

  const [activeSlide, setactiveSlide] = useState(0);
  const [activeSecondSlide, setactiveSecondSlide] = useState(0);

  const changeSlide = (newSlide: number) => {
    setactiveSlide(newSlide);
  };

  const changeSecondSlide = (newSlide: number) => {
    setactiveSecondSlide(newSlide);
  };

  function goToPage(numberPage: number) {
    const swiper = (document.getElementById("partnersSwiper") as any)?.swiper;
    swiper.slideTo(numberPage, 1000, false);
  }

  function goToPrev() {
    const swiper = (document.getElementById("partnersSwiper") as any)?.swiper;
    if (swiper) {
      swiper.slidePrev(1000, false);
    }
  }

  function goToNext() {
    const swiper = (document.getElementById("partnersSwiper") as any)?.swiper;
    if (swiper) {
      swiper.slideNext(1000, false);
    }
  }

  function secondGoToPage(numberPage: number) {
    const swiper = (document.getElementById("partnersSecondSwiper") as any)
      ?.swiper;
    swiper.slideTo(numberPage, 1000, false);
  }

  function secondGoToPrev() {
    const swiper = (document.getElementById("partnersSecondSwiper") as any)
      ?.swiper;
    if (swiper) {
      swiper.slidePrev(1000, false);
    }
  }

  function secondGoToNext() {
    const swiper = (document.getElementById("partnersSecondSwiper") as any)
      ?.swiper;
    if (swiper) {
      swiper.slideNext(1000, false);
    }
  }

  const isLastSlide = activeSlide === allFirstRows.length - 1;
  const isFirstSlide = activeSlide === 0;

  const isLastSlideOnSecond = activeSecondSlide === allSecondRows.length - 1;
  const isFirstSlideOnSecond = activeSecondSlide === 0;

  return (
    <div className="PartnersPage">
      <div className="parnters-container bg-black py-6 px-10">
        <div className="my-2 w-full h-1/3 flex justify-center">
          <p className="text-xl text-white font-semibold block pb-4">
            Our Partners
          </p>
        </div>

        <div className="lg:py-4 lg:flex block justify-center px-10 relative">
          <Swiper
            slidesPerView={1}
            onSlideChange={(swiper) => changeSlide(swiper.activeIndex)}
            className="relative"
            id="partnersSwiper"
            breakpoints={{
              // when window width is >= 640px
              640: {
                slidesPerView: 2,
              },
              // when window width is >= 768px
              768: {
                slidesPerView: 3,
              },
              // when window width is >= 1024px
              1024: {
                slidesPerView: 4,
              },
            }}
          >
            {allFirstRows.map((row, index) => (
              <SwiperSlide key={index}>
                <div
                  className="bg-white my-4 mx-5 rounded-lg "
                  // style={{
                  //   boxShadow:
                  //     "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                  // }}
                >
                  <div className={row.containerClass}>
                    <img
                      src={row.src}
                      alt={row.description}
                      className={row.class}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* controllers */}
          {!isFirstSlide && (
            <img
              src={prevSlideIcon}
              alt=""
              className="w-[60px] lg:w-[100px] absolute -left-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={goToPrev}
            />
          )}
          {!isLastSlide && (
            <img
              src={nextSlideIcon}
              alt=""
              className="w-[50px] lg:w-[80px] absolute -right-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={goToNext}
            />
          )}
        </div>

        <div className="flex justify-center my-6">
          <div className="line w-11/12 border-[.5px] border-gray-600"></div>
        </div>

        <div className="lg:py-4 lg:flex block justify-center px-10 relative">
          <Swiper
            slidesPerView={1}
            onSlideChange={(swiper) => changeSecondSlide(swiper.activeIndex)}
            className="relative"
            id="partnersSecondSwiper"
            breakpoints={{
              // when window width is >= 640px
              640: {
                slidesPerView: 2,
              },
              // when window width is >= 768px
              768: {
                slidesPerView: 3,
              },
              // when window width is >= 1024px
              1024: {
                slidesPerView: 4,
              },
            }}
          >
            {allSecondRows.map((row, index) => (
              <SwiperSlide key={index}>
                <div
                  className="bg-white my-4 mx-5 rounded-lg "
                  // style={{
                  //   boxShadow:
                  //     "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
                  // }}
                >
                  <div className={row.containerClass}>
                    <img
                      src={row.src}
                      alt={row.description}
                      className={row.class}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* controllers */}
          {!isFirstSlideOnSecond && (
            <img
              src={prevSlideIcon}
              alt=""
              className="w-[60px] lg:w-[100px] absolute -left-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={secondGoToPrev}
            />
          )}
          {!isLastSlideOnSecond && (
            <img
              src={nextSlideIcon}
              alt=""
              className="w-[50px] lg:w-[80px] absolute -right-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={secondGoToNext}
            />
          )}
        </div>

        <div className="lg:mt-8 w-full h-1/3 flex justify-center">
          <div className="p-4 float-right">
            <a
              href="/partners"
              className="linear hover:bg-blue-700 text-white font-bold py-2 px-12 rounded-xl text-sm font-normal"
            >
              View more
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
