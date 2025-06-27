"use client";
import React from "react";
import { Store } from "@/types/store";
import Image from "next/image";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const RestaurantItem = ({ store }: { store: Store }) => {
  return (
    <div className="group bg-gray-100 rounded-lg shadow-md p-4">
      <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-white shadow-1 min-h-[270px] mb-4">
        {store.is_verified && (
          <span className="absolute top-2 right-2 z-10 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            Verified
          </span>
        )}
        <Image src={`${store.logoUrl}`} alt={store.name} width={250} height={250} />
      </div>

      <h3 className="font-medium text-dark ease-out duration-200 hover:text-blue mb-1.5">{store.name}</h3>
      <p className="text-custom-sm text-gray-600 mb-4">{store.address}</p>

      <Link href={`/restaurants/${store.id}`}>
        <button
          className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange hover:bg-orange-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange"
        >
          View Food Items
        </button>
      </Link>
    </div>
  );
};

export default RestaurantItem;
