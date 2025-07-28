import React from "react";
import HeroCarousel from "./HeroCarousel";
import Image from "next/image";

interface Banner {
  id: string;
  imageUrl: string;
  name: string;
  description: string;
}

interface HeroProps {
  banners: Banner[];
}

const Hero = ({ banners }: HeroProps) => {
  return (
    <section className="overflow-hidden pb-8 sm:pb-12 lg:pb-0 xl:pb-0 bg-white">
      <div className="max-w-[1170px] w-full mx-auto sm:px-4 xl:px-0 pt-0 pb-2">
        <div className="flex flex-wrap gap-5">
          <div className="xl:max-w-[1170px] w-full">
            <div className="relative z-1 rounded-[10px] bg-white overflow-hidden">

              <HeroCarousel banners={banners} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
