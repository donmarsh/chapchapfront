"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getImageUrl } from "@/utils/bunny-utils";

interface Category {
  id: number;
  name: string;
  image_url?: string;
  count?: number;
  product_sub_categories?: { id: number; name: string; image_url?: string; count?: number }[];
}

interface Service {
  id: number;
  name: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  productCategories: Category[];
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ productCategories, mobileOpen, setMobileOpen }) => {
  const [mobileSidebarVisible, setMobileSidebarVisible] = useState(false);
  const [sidebarAnimatingIn, setSidebarAnimatingIn] = useState(false);
  // For Amazon-style mobile navigation
  const [activeCategory, setActiveCategory] = useState<null | Category>(null);

  useEffect(() => {
    if (mobileOpen) {
      setMobileSidebarVisible(true);
      // Next tick, trigger animation
      setTimeout(() => setSidebarAnimatingIn(true), 10);
    } else {
      setSidebarAnimatingIn(false);
      // Wait for animation before removing from DOM
      const timeout = setTimeout(() => setMobileSidebarVisible(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [mobileOpen]);

  const sidebarRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {/* Mobile overlay with slide animation */}
      {mobileSidebarVisible && (
        <aside
          ref={sidebarRef}
          className={`fixed top-0 left-0 z-[10000] w-[270px] h-full bg-white border-r shadow-lg transition-transform duration-500 lg:hidden flex flex-col
            ${sidebarAnimatingIn ? 'translate-x-0' : '-translate-x-full'}
          `}
          style={{ transform: sidebarAnimatingIn ? 'translateX(0)' : 'translateX(-100%)' }}
        >
          <div className="flex items-center px-2 py-3 border-b bg-white sticky top-0 z-10">
            {activeCategory ? (
              <button
                aria-label="Back"
                className="mr-2 p-2 rounded-full bg-gray-100 border text-gray-700 hover:bg-gray-200"
                onClick={() => setActiveCategory(null)}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
            ) : null}
            <span className="font-semibold text-base text-gray-800 flex-1 text-left">{activeCategory ? activeCategory.name : 'Categories'}</span>
            <button
              aria-label="Close menu"
              className="p-2 rounded-full bg-gray-100 border text-gray-700 hover:bg-gray-200 ml-2"
              onClick={() => {
                setActiveCategory(null);
                setMobileOpen(false);
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="4" y1="4" x2="16" y2="16" /><line x1="16" y1="4" x2="4" y2="16" /></svg>
            </button>
          </div>
          <div className="overflow-y-scroll flex-1 py-2 scrollbar-hide">
            {/* Main category list */}
            {!activeCategory && (
              <div>
                {productCategories
                  .filter((cat) => !["services", "restaurants", "real estate"].includes(cat.name.toLowerCase()))
                  .map((cat) => (
                    <div
                      key={cat.id}
                      className="relative group"
                    >
                      {cat.product_sub_categories && cat.product_sub_categories.length > 0 ? (
                        <button
                          className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all relative ${"hover:bg-[#e3eaf5] text-gray-800"
                            }`}
                          style={{ minHeight: 48 }}
                          onClick={() => setActiveCategory(cat)}
                        >
                          {cat.image_url && (
                            <Image
                              src={getImageUrl(cat.image_url)}
                              alt={cat.name}
                              width={24}
                              height={24}
                              className="w-6 h-6 object-contain rounded mr-3"
                            />
                          )}
                          <span className="flex-1 truncate">{cat.name}</span>
                          {cat.count && (
                            <span className="text-xs text-gray-500 whitespace-nowrap ml-auto">{cat.count.toLocaleString()} ads</span>
                          )}
                          <span className="absolute right-4 top-1/2 -translate-y-1/2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                        </button>
                      ) : (
                        <Link
                          href={`/products?category=${encodeURIComponent(cat.name)}`}
                          className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all relative hover:bg-[#e3eaf5] text-gray-800`}
                          style={{ minHeight: 48 }}
                        >
                          {cat.image_url && (
                            <Image
                              src={getImageUrl(cat.image_url)}
                              alt={cat.name}
                              width={24}
                              height={24}
                              className="w-6 h-6 object-contain rounded mr-3"
                            />
                          )}
                          <span className="flex-1 truncate">{cat.name}</span>
                          {cat.count && (
                            <span className="text-xs text-gray-500 whitespace-nowrap ml-auto">{cat.count.toLocaleString()} ads</span>
                          )}
                        </Link>
                      )}
                    </div>
                  ))}
              </div>
            )}
            {/* Subcategory list */}
            {activeCategory && activeCategory.product_sub_categories && (
              <div>
                {activeCategory.product_sub_categories
                  .filter(sub => sub.name.toLowerCase() !== "services" && sub.name.toLowerCase() !== "restaurants")
                  .map((sub) => (
                    <Link
                      key={sub.id}
                      href={`/products/?sub_category_id=${sub.id}`}
                      className="flex items-center px-4 py-3 text-sm hover:bg-[#e3eaf5] text-gray-700 hover:text-orange-600 transition-colors"
                    >
                      {sub.image_url && (
                        <Image
                          src={getImageUrl(sub.image_url)}
                          alt={sub.name}
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain rounded mr-3"
                        />
                      )}
                      <span className="flex-1 truncate">{sub.name}</span>
                      {sub.count && (
                        <span className="ml-2 text-xs text-gray-400 whitespace-nowrap">
                          {sub.count.toLocaleString()}
                        </span>
                      )}
                    </Link>
                  ))}
              </div>
            )}
            {/* Services Section */}
            <div
              className="relative group mt-4"
            >
              <div className="px-4 pb-2 text-sm text-gray-500 font-semibold">Services</div>
              <button
                className="flex items-center w-full px-4 py-3 text-sm text-left transition-all relative hover:bg-[#e3eaf5] text-gray-800"
                style={{ minHeight: 48 }}
              >
                <span className="flex-1">All Services</span>
                <span className="absolute right-4 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};

export default Sidebar;