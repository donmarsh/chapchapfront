import React from "react";
import VerticalCarousel from "./VerticalCarousel";
import Image from "next/image";

interface Banner {
  id: string;
  imageUrl: string;
  name: string;
  description: string;
}

interface SideBannersProps {
  banners: Banner[];
}

const SideBanners = ({ banners }: SideBannersProps) => {
  return (
    <aside className="w-full flex flex-col rounded-2xl items-center mt-2">      
      <div className="w-full rounded-[10px]">
        <VerticalCarousel banners={banners} />
      </div>
    </aside>
  );
};

export default SideBanners;
