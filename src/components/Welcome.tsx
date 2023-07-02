import React, { useState, useEffect, useRef } from "react";
import welcomeBg from "../assets/images/home-hero.png";
import welcomeBgTwo from "../assets/images/slider2.png";
import welcomeBgThree from "../assets/images/slider3.png";
import prevSlideIcon from "../assets/icons/prev.png";
import nextSlideIcon from "../assets/icons/next.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";

type Props = {};

const Welcome = (props: Props) => {
  const slides = [
    {
      id: 1,
      title: "Unlock the Power of Efficiency and Reliability",
      subtitle:
        "Experience seamless operations and unleash the full potential of your business with our state-of-the-art datacenter solutions",
      image: welcomeBg,
    },
    {
      id: 2,
      title: "Transform Your Business with VubaTech's Innovative IT Solutions",
      subtitle:
        "At VubaTech, we specialize in delivering cutting-edge IT solutions that are designed to revolutionize businesses worldwide.",
      image: welcomeBgTwo,
    },
    {
      id: 3,
      title: "Experience Seamless IT Transformation with VubaTech's Cloud Migration and Cyber Management Services",
      subtitle:
        "Embrace the future of IT with VubaTech. Our cloud migration services enable you to seamlessly transition your business to the cloud, providing scalability, flexibility, and improved efficiency.",
      image: welcomeBgThree,
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef<any>(null);

  const changeSlide = (newSlide: number) => {
    setActiveSlide(newSlide);
  };

  useEffect(() => {
    const swiper = swiperRef.current?.swiper;
    const interval = setInterval(() => {
      if (swiper) {
        const nextSlide = (activeSlide + 1) % slides.length;
        swiper.slideTo(nextSlide, 2500);
        setActiveSlide(nextSlide);
      }
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [activeSlide, slides.length]);

  function goToPrev() {
    const swiper = swiperRef.current?.swiper;
    if (swiper) {
      swiper.slidePrev(1000);
    }
  }

  function goToNext() {
    const swiper = swiperRef.current?.swiper;
    if (swiper) {
      swiper.slideNext(1000);
    }
  }

  return (
    <Swiper
      slidesPerView={1}
      onSlideChange={(swiper) => changeSlide(swiper.activeIndex)}
      className="relative"
      ref={swiperRef}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${slide.image})`,
            }}
            className={
              "home min-h-[90vh] w-full py-24 flex flex-col justify-center items-center pb-20"
            }
          >
            <h1 className="text-transparent bg-gradient-to-r from-white via-gray-300 to-blue-400 bg-clip-text text-[30px] lg:text-[80px] font-extrabold text-center mb-[50px] max-w-[85%]">
              {slide.title}
            </h1>

            <p className="text-white font-light text-[14px] lg:text-[25px] max-w-[70%] lg:max-w-[923px] text-center">
              {slide.subtitle}
            </p>

            {/* controllers */}
            <img
              src={prevSlideIcon}
              alt=""
              className="w-[60px] lg:w-[100px] absolute left-0 lg:left-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={goToPrev}
            />
            <img
              src={nextSlideIcon}
              alt=""
              className="w-[50px] lg:w-[80px] absolute right-0 lg:right-4 top-0 bottom-0 my-auto cursor-pointer"
              onClick={goToNext}
            />

            <div className="absolute bottom-4 right-0 left-0 flex flex-row justify-center gap-[12px] items-center">
              {slides.map((item, index) => {
                const activeClasses =
                  index === activeSlide
                    ? "bg-[#6DDCFF] border-[1px] border-white"
                    : "bg-[#F5F5F5]";
                return (
                  <div key={index}>
                    <button
                      style={{ outline: "none" }}
                      className={
                        "h-[17px] w-[17px] rounded-full " + activeClasses
                      }
                      key={item.id}
                      onClick={() => {
                        setActiveSlide(index);
                        const swiper = swiperRef.current?.swiper;
                        if (swiper) {
                          swiper.slideTo(index, 1000);
                        }
                      }}
                    ></button>
                  </div>
                );
              })}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Welcome;
