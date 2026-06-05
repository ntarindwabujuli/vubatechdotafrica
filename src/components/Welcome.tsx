import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import welcomeBg from "../assets/images/home-hero.png";
import welcomeBgTwo from "../assets/images/slider2.png";
import welcomeBgThree from "../assets/images/slider3.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Welcome = () => {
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
      title:
        "Seamless IT Transformation with Cloud Migration & Cyber Management",
      subtitle:
        "Embrace the future of IT with VubaTech. Our cloud migration services enable you to seamlessly transition your business to the cloud — with scalability, flexibility and improved efficiency.",
      image: welcomeBgThree,
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    const swiper = swiperRef.current?.swiper;
    const interval = setInterval(() => {
      if (swiper) {
        const nextSlide = (activeSlide + 1) % slides.length;
        swiper.slideTo(nextSlide, 2500);
        setActiveSlide(nextSlide);
      }
    }, 6000);
    return () => clearInterval(interval);
  }, [activeSlide, slides.length]);

  const goToPrev = () => swiperRef.current?.swiper?.slidePrev(900);
  const goToNext = () => swiperRef.current?.swiper?.slideNext(900);

  return (
    <section className="relative">
      <Swiper
        slidesPerView={1}
        onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
        className="relative"
        ref={swiperRef}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              style={{
                backgroundImage: `linear-gradient(120deg, rgba(3,10,28,0.94) 0%, rgba(5,30,72,0.82) 50%, rgba(8,58,120,0.6) 100%), url(${slide.image})`,
              }}
              className="home relative flex min-h-[88vh] w-full flex-col items-center justify-center px-5 py-24 sm:px-6 sm:py-28"
            >
              <div className="pointer-events-none absolute inset-0 bg-brand-radial" />

              <motion.div
                key={`content-${slide.id}-${activeSlide}`}
                variants={container}
                initial="hidden"
                animate={activeSlide === slide.id - 1 ? "visible" : "hidden"}
                className="relative z-10 max-w-5xl text-center"
              >
                <motion.span
                  variants={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  VubaTech • IT Solutions
                </motion.span>

                <motion.h1
                  variants={item}
                  className="mt-7 bg-gradient-to-r from-white via-white to-brand-light bg-clip-text text-[34px] font-bold leading-[1.08] tracking-tight text-transparent sm:text-[52px] lg:text-[70px]"
                >
                  {slide.title}
                </motion.h1>

                <motion.p
                  variants={item}
                  className="mx-auto mt-6 max-w-2xl text-[15px] font-light text-white/85 sm:text-lg"
                >
                  {slide.subtitle}
                </motion.p>

                <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/solutions" className="btn-primary">
                      Explore Solutions
                      <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/contactUs"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/15"
                    >
                      Get in Touch
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Arrow controls */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={goToPrev}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/25 lg:left-6 lg:h-12 lg:w-12"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={goToNext}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/25 lg:right-6 lg:h-12 lg:w-12"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={22} />
              </motion.button>

              {/* Indicators */}
              <div className="absolute bottom-7 left-0 right-0 z-10 flex justify-center gap-2.5">
                {slides.map((dot, index) => (
                  <button
                    key={dot.id}
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => {
                      setActiveSlide(index);
                      swiperRef.current?.swiper?.slideTo(index, 900);
                    }}
                    className={
                      "h-2 rounded-full transition-all duration-300 " +
                      (index === activeSlide ? "w-8 bg-accent" : "w-2.5 bg-white/50 hover:bg-white/80")
                    }
                  />
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Welcome;
