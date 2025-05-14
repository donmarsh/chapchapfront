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
    href: "/restaurants",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M8 2v10M8 12c0 4 4 4 4 0V2" strokeWidth="2"/><rect x="16" y="2" width="2" height="10" rx="1" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Services",
    href: "/services",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M12 8v4l3 3" strokeWidth="2"/><circle cx="12" cy="12" r="10" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Vehicles",
    href: "/vehicles",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><rect x="3" y="13" width="18" height="6" rx="2" strokeWidth="2"/><circle cx="7" cy="19" r="2" strokeWidth="2"/><circle cx="17" cy="19" r="2" strokeWidth="2"/><rect x="7" y="9" width="10" height="4" rx="1" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Property",
    href: "/property",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M3 10L12 3l9 7v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8z" strokeWidth="2"/><rect x="9" y="14" width="6" height="6" strokeWidth="2"/></svg>
    ),
  },
  {
    label: "Trending",
    href: "/trending",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a"><path d="M3 17l6-6 4 4 8-8" strokeWidth="2"/><circle cx="21" cy="7" r="2" strokeWidth="2"/></svg>
    ),
  },
];

const StoreTypes = () => {
  return (
    <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center py-6">
        {storeTypes.map((type) => (
          <Link
            key={type.label}
            href={type.href}
            className="flex flex-col items-center rounded-lg p-6 w-60 shadow hover:brightness-95 transition cursor-pointer"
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
