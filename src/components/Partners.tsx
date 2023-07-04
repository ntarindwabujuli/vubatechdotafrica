import prevSlideIcon from "../assets/icons/prev.png";
import nextSlideIcon from "../assets/icons/next.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";
import FastMarquee from 'react-fast-marquee';
import { secondRow } from "./elements/partners";
import { firstRow } from "./elements/partners";

import { useState } from "react";


const Partners = () =>{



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

  // const isLastSlide = activeSlide === allFirstRows.length - 1;
  // const isFirstSlide = activeSlide === 0;

  // const isLastSlideOnSecond = activeSecondSlide === allSecondRows.length - 1;
  // const isFirstSlideOnSecond = activeSecondSlide === 0;

  return (
    <div className="PartnersPage">
      <div className="parnters-container bg-black py-6 px-10">
        <div className="my-2 w-full h-1/3 flex justify-center">
          <p className="text-xl text-white font-semibold block pb-4">
            Our Partners
          </p>
        </div>
        <div className="w-full">
        <FastMarquee direction="right" gradient={false}>
          {firstRow.map((item:any, index:number) => (
            <div
            // className="bg-white my-4 mx-5 rounded-lg "
            // style={{
            //   boxShadow:
            //     "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
            // }}
          >
            <div className="w-96 bgPartnersLogo bg-white p-2 border rounded text-xl font-black mx-4 md:mx-6 border-gray-200 shadow min-w-[170px] min-h-[100px] flex justify-center items-center">
              <img
                src={item.src}
                alt={item.description}
                className="object-cover"
              />
              
            </div>
          </div>
          ))}
        </FastMarquee>
        
        </div>
        <div className="w-full pt-12">
        <FastMarquee direction="left" gradient={false}>
          {secondRow.map((item:any, index:number) => (
            <div
            // className="bg-white my-4 mx-5 rounded-lg "
            // style={{
            //   boxShadow:
            //     "16px 12px 16px 12px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
            // }}
          >
            <div className="w-96 bgPartnersLogo bg-white p-2 border rounded text-xl font-black mx-4 md:mx-6 border-gray-200 shadow min-w-[170px] min-h-[100px] flex justify-center items-center">
              <img
                src={item.src}
                alt={item.description}
                className="object-cover"
              />
              
            </div>
          </div>
          ))}
        </FastMarquee>
        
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
            {firstRow.map((row, index) => (
              <SwiperSlide key={index}>
                
              </SwiperSlide>
            ))}
          </Swiper>

          {/* controllers
          {!isFirstSlide && (
            <img
              src={prevSlideIcon}
              alt=""
              className="w-[60px] lg:w-[100px] absolute -left-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={goToPrev}
            />
          )} */}
          {/* {!isLastSlide && (
            <img
              src={nextSlideIcon}
              alt=""
              className="w-[50px] lg:w-[80px] absolute -right-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={goToNext}
            />
          )} */}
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
            {/* {allSecondRows.map((row, index) => (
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
            ))} */}
          </Swiper>

          {/* controllers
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
          )} */}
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
