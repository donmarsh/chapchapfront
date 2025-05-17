import React from "react";
import Link from "next/link";

const storeTypes = [
  {
    label: "Stores",
    href: "/stores",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><rect x="3" y="7" width="18" height="13" rx="2" strokeWidth="2"/><path d="M16 3v4M8 3v4" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Restaurants",
    href: "/stores?category=restaurants",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M8 2v8M8 12v8" strokeWidth="2" strokeLinecap="round"/><path d="M6 2v8M6 12v8" strokeWidth="2" strokeLinecap="round"/><path d="M18 2c-1.104 0-2 .896-2 2 0 1.657 2 3 2 5v11" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    label: "Services",
    href: "/stores?category=restaurants",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M22 19.07l-2.13-2.13a3 3 0 0 0-4.24 0l-1.06 1.06a3 3 0 0 0 0 4.24l2.13 2.13a2 2 0 0 0 2.83 0l2.13-2.13a2 2 0 0 0 0-2.83z" strokeWidth="2"/><path d="M14.12 14.12l-1.06-1.06a3 3 0 0 1 0-4.24l1.06-1.06a3 3 0 0 1 4.24 0l1.06 1.06a3 3 0 0 1 0 4.24l-1.06 1.06" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Vehicles",
    href: "/stores?category=vehicles",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><rect x="3" y="13" width="18" height="6" rx="2" strokeWidth="2"/><circle cx="7" cy="19" r="2" strokeWidth="2"/><circle cx="17" cy="19" r="2" strokeWidth="2"/><rect x="7" y="9" width="10" height="4" rx="1" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Property",
    href: "/stores?category=property",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M3 10L12 3l9 7v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8z" strokeWidth="2"/><rect x="9" y="14" width="6" height="6" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Trending",
    href: "/stores",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M3 17l6-6 4 4 8-8" strokeWidth="2"/><circle cx="21" cy="7" r="2" strokeWidth="2"/></svg>
    ),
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
            <span className="mb-3 text-gray-700">{type.icon}</span>
            <span className="font-semibold text-lg text-center" style={{ color: '#1a1a1a' }}>{type.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StoreTypes;
