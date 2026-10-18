import { Category } from "@/types/category";
import React from "react";
import Image from "next/image";
import { getImageUrl } from "@/utils/image-utils";

const SingleItem = ({ item }: { item: Category & { parent_category_name?: string } }) => {
  const href = item.parent_category_name 
    ? `/products?category=${encodeURIComponent(item.parent_category_name)}&sub_category=${encodeURIComponent(item.name)}`
    : `/products?category=${encodeURIComponent(item.name)}`;

  return (
    <a href={href} className="group flex flex-col items-center">
      <div className="relative w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] bg-[#F2F3F8] rounded-full flex items-center justify-center mb-4 overflow-hidden">
        {item.image_url ? (
          <div className="relative w-[60px] h-[60px] sm:w-[70px] sm:h-[70px]">
            <Image 
              src={getImageUrl(item.image_url || '', 70, 70)} 
              alt={item.name || "Category"} 
              fill
              className="object-contain"
              sizes="(max-width: 640px) 60px, 70px"
            />
          </div>
        ) : (
          <div className="relative w-[60px] h-[60px] sm:w-[70px] sm:h-[70px]">
            <Image 
              src="/images/logo/favicon.png"
              alt={item.name || "Category"} 
              fill
              className="object-contain"
              sizes="(max-width: 640px) 60px, 70px"
            />
          </div>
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
