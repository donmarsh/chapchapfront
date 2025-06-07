import { Brand } from "@/types/brand";
import React from "react";
import Image from "next/image";
import { getImageUrl } from "@/utils/bunny-utils";

const SingleItem = ({ item }: { item: Brand }) => {
  return (
    <a href={`/products?brand=${item.name}`} className="group flex flex-col items-center">
      <div className="relative w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] bg-[#F2F3F8] rounded-full flex items-center justify-center mb-4 overflow-hidden">
        {item.logo ? (
          <div className="relative w-[60px] h-[60px] sm:w-[70px] sm:h-[70px]">
            <Image 
              src={getImageUrl(item.logo)} 
              alt={item.name} 
              fill
              className="object-contain"
              sizes="(max-width: 640px) 60px, 70px"
            />
          </div>
        ) : (
          <div className="text-gray-400 text-sm">No Logo</div>
        )}
      </div>

      <div className="flex justify-center">
        <h3 className="inline-block font-medium text-center text-dark bg-gradient-to-r from-orange to-orange bg-[length:0px_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 hover:bg-[length:100%_3px] group-hover:bg-[length:100%_1px] group-hover:text-orange">
          {item.name}
        </h3>
      </div>
    </a>
  );
};

export default SingleItem;
