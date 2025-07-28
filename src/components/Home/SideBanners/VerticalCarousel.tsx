"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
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

interface VerticalCarouselProps {
  banners?: Banner[];
}



const VerticalCarousel = ({ banners }: VerticalCarouselProps) => {
  if (!banners || banners.length === 0) {
    return (
      <div className="w-full h-[500px] bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-600 mb-2">Welcome to ChapChap Mall</h2>
          <p className="text-sm text-gray-500">Your one-stop shopping destination</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[700px]">
      <Swiper
        modules={[Pagination, Autoplay]}
        direction="vertical"
        spaceBetween={0}
        slidesPerView={1}
        loop
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          reverseDirection: false,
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

export default VerticalCarousel;
