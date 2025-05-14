import React from "react";
import HeroCarousel from "./HeroCarousel";
import HeroFeature from "./HeroFeature";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="overflow-hidden pb-8 sm:pb-12 lg:pb-0 xl:pb-0 pt-20 sm:pt-20 lg:pt-24 xl:pt-16 bg-[#E5EAF4]">
      <div className="max-w-[1170px] w-full mx-auto sm:px-4 xl:px-0 pt-8 pb-2">
        <div className="flex flex-wrap gap-5">
          <div className="xl:max-w-[1170px] w-full">
            <div className="relative z-1 rounded-[10px] bg-white overflow-hidden">
              {/* <!-- bg shapes --> */}
              <Image
                src="/images/hero/hero-bg.png"
                alt="hero bg shapes"
                className="absolute right-0 bottom-0 -z-1"
                width={534}
                height={520}
              />

              <HeroCarousel />
            </div>
          </div>

          
        </div>
      </div>

      {/* <!-- Hero features --> */}
    </section>
  );
};

export default Hero;
