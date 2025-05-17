"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
      <div className="w-full h-[400px] bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Welcome to ChapChap Mall</h2>
          <p className="text-gray-500">Your one-stop shopping destination</p>
        </div>
      </div>
    );
  }

  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={0}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      className="hero-carousel"
    >
      {banners.map((banner) => (
        <SwiperSlide key={banner.id}>
          <div className="relative">
            <Image
              src={`${API_URL}${banner.imageUrl}`}
              alt={banner.name}
              width={1170}
              height={400}
              className="w-full h-[400px] object-cover"
            />
            
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroCarousel;
