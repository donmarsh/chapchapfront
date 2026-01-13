"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/utils/bunny-utils";

interface ClickBanner {
    id: string;
    imageUrl: string;
    name: string;
    description: string;
    url:string;
}

interface ClickBannersProps {
  banners: ClickBanner[];
}

const AUTO_SCROLL_INTERVAL = 3000;
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ClickBanners: React.FC<ClickBannersProps> = ({ banners }) => {
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll effect
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, AUTO_SCROLL_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [banners.length]);

  // Scroll to current banner
  useEffect(() => {
    if (scrollRef.current) {
      const scrollTo = current * 240; // 220px image + 20px gap
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  }, [current]);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % banners.length);
      }, AUTO_SCROLL_INTERVAL);
    }
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % banners.length);
      }, AUTO_SCROLL_INTERVAL);
    }
  };

  return (
    <div className="relative w-full max-w-[1170px] mx-auto">
      {/* Scrollable Banners */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto no-scrollbar scroll-smooth gap-2 px-0 sm:px-4"
        style={{ scrollBehavior: "smooth" }}
      >
        {banners.map((banner, idx) => (
          <Link
            href={banner.url}
            key={banner.id}
            className="flex-shrink-0 w-[200px] h-[200px] bg-white flex items-center justify-center relative group shadow-md hover:shadow-lg transition-shadow duration-300 rounded-2xl"
          >
            <Image
                src={getImageUrl(banner.imageUrl)} 
                alt={banner.description}
              width={200}
              height={200}
              className="object-cover w-[220px] h-[220px] rounded-2xl"
            />
          </Link>
        ))}
      </div>
      {/* Left Button */}
      <button
        onClick={handlePrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-gray-100 z-10"
        aria-label="Previous"
        style={{ left: 0 }}
      >
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path d="M15 19l-7-7 7-7" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Right Button */}
      <button
        onClick={handleNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-orange-300 rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-orange-100 z-10"
        aria-label="Next"
        style={{ right: 0 }}
      >
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path d="M9 5l7 7-7 7" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Dots */}
      <div className="flex justify-center mt-4 gap-2">
        {banners.map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 rounded-full ${idx === current ? "bg-green-500" : "bg-gray-300"} transition-colors`}
          />
        ))}
      </div>
    </div>
  );
};

export default ClickBanners;
