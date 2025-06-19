import React from "react";
import Link from "next/link";
import Image from "next/image";

const storeTypes = [
  {
    label: "Stores",
    href: "/stores",
    icon: "/images/categories/stores.svg",
  },
  {
    label: "Restaurants",
    href: "/restaurants",
    icon: "/images/categories/restaurants.svg",
  },
  {
    label: "Services",
    href: "/stores?category=services",
    icon: "/images/categories/services.svg",
  },
  {
    label: "Vehicles",
    href: "/vehicles",
    icon: "/images/categories/vehicles.svg",
  },
  {
    label: "Property",
    href: "/listings",
    icon: "images/categories/properties.svg",
  },
  {
    label: "Trending",
    href: "/stores",
    icon: "/images/categories/trending.svg",
  },
];

const StoreTypes = () => {
  return (
    <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 justify-center items-center py-6">
        {storeTypes.map((type) => (
          <Link
            key={type.label}
            href={type.href}
            className="flex flex-col items-center rounded-lg p-6 shadow hover:brightness-95 transition cursor-pointer w-full"
            style={{ background: '#D9D9D9' }}
          >
            <Image src={type.icon} alt={type.label} width={48} height={48} />
            <span className="font-semibold text-lg text-center" style={{ color: '#1a1a1a' }}>{type.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StoreTypes;
