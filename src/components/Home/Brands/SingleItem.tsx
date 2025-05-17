import { Brand } from "@/types/brand";
import React from "react";
import Image from "next/image";

const SingleItem = ({ item }: { item: Brand }) => {
  return (
    <a href={`/products?brand=${item.name}`} className="group flex flex-col items-center">
      <div className="max-w-[130px] w-full bg-[#F2F3F8] h-32.5 rounded-full flex items-center justify-center mb-4">
        {item.logo ? (
          <Image 
            src={`${process.env.NEXT_PUBLIC_API_URL}${item.logo}`} 
            alt={item.name} 
            width={82} 
            height={62} 
          />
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
