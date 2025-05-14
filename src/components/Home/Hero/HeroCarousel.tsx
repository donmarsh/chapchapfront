"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css/pagination";
import "swiper/css";

import Image from "next/image";

const bannerImages = [
  "/images/banners/blackfriday.png",
  "/images/banners/burgers.png",
  // Add more banner image paths as needed
];

const HeroCarousal = () => {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel"
    >
      {bannerImages.map((src, idx) => (
        <SwiperSlide key={idx}>
          <div className="flex justify-center items-center w-full h-[300px] sm:h-[400px] lg:h-[500px] bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={src}
              alt={`Banner ${idx + 1}`}
              fill
              style={{ objectFit: "contain" }}
              className="w-full h-full"
              sizes="(max-width: 768px) 100vw, 1170px"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroCarousal;
