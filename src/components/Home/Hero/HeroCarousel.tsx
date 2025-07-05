"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { getImageUrl } from "@/utils/bunny-utils";

interface Banner {
  id: string;
  imageUrl: string;
  name: string;
  description: string;
}

interface HeroCarouselProps {
  banners?: Banner[];
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const defaultBanners = [
  {
    id: "1",
    imageUrl: "/images/banners/default-banner.jpg",
    name: "Welcome to ChapChap Mall",
    description: "Your one-stop shopping destination"
  }
];

const HeroCarousel = ({ banners = defaultBanners }: HeroCarouselProps) => {
  if (!banners || banners.length === 0) {
    return (
      <div className="w-full h-[100px] md:h-[150px] lg:h-[200px] bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl md:text-2xl font-bold text-gray-600 mb-2">Welcome to ChapChap Mall</h2>
          <p className="text-sm md:text-base text-gray-500">Your one-stop shopping destination</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[100px] md:h-[150px] lg:h-[200px]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        className="w-full h-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id} className="w-full h-full">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={getImageUrl(banner.imageUrl)} 
                alt={banner.name}
                fill
                className="object-cover object-center w-full h-full"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                  width: '100%',
                  height: '100%'
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroCarousel;
