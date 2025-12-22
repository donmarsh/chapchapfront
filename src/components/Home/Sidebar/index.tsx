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
  services: Service[];
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;

}

const Sidebar: React.FC<SidebarProps> = ({ productCategories, services, mobileOpen, setMobileOpen }) => {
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
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const megaMenuTimeout = useRef<NodeJS.Timeout | null>(null);
  const [desktopMegaOpen, setDesktopMegaOpen] = useState(false);

  useEffect(() => {
    return () => {
      if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    };
  }, []);

  const openMegaMenu = () => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setDesktopMegaOpen(true);
  };

  const toggleMegaMenu = () => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setDesktopMegaOpen((prev) => !prev);
  };

  const scheduleCloseMegaMenu = () => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    megaMenuTimeout.current = setTimeout(() => setDesktopMegaOpen(false), 160);
  };

  const visibleCategories = productCategories.filter(
    (cat) => !["services", "real estate"].includes(cat.name.toLowerCase())
  );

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
          className={`fixed top-0 left-0 z-[10000] w-[270px] h-full bg-white border-r shadow-lg transition-transform duration-500 md:hidden flex flex-col
            ${sidebarAnimatingIn ? 'translate-x-0' : '-translate-x-full'}
          `}
          style={{ transform: sidebarAnimatingIn ? 'translateX(0)' : 'translateX(-100%)' }}
        >
          <div className="flex items-center px-4 py-3 border-b bg-white sticky top-0 z-10">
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
                          className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all relative ${
                            "hover:bg-[#e3eaf5] text-gray-800"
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
      {/* Desktop mega menu */}
      <div
        ref={megaMenuRef}
        className="relative hidden w-full md:block"
        onMouseEnter={openMegaMenu}
        onMouseLeave={scheduleCloseMegaMenu}
      >
        <button
          className="flex items-center justify-between w-[260px] h-[56px] rounded-2xl bg-[#f7fafd] border shadow-md px-4 text-sm font-semibold text-gray-800 hover:border-[#e67817] hover:text-[#e67817] transition-colors"
          aria-expanded={desktopMegaOpen}
          onClick={toggleMegaMenu}
        >
          <span className="text-left">Categories</span>
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {desktopMegaOpen && (
          <div className="absolute left-0 top-full mt-3 w-[1100px] max-w-[calc(100vw-32px)] max-h-[640px] rounded-2xl border bg-white shadow-2xl overflow-y-auto scrollbar-hide z-[9999]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
              {visibleCategories.map((cat) => (
                <div key={cat.id} className="flex flex-col gap-2">
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="flex items-center gap-3 text-base font-semibold text-gray-800 hover:text-[#e67817] transition-colors"
                  >
                    {cat.image_url ? (
                      <Image
                        src={getImageUrl(cat.image_url)}
                        alt={cat.name}
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain rounded-lg"
                      />
                    ) : (
                      <span className="h-8 w-8 rounded-lg bg-[#f3f4f6] inline-flex items-center justify-center text-gray-500 text-sm">{cat.name.charAt(0)}</span>
                    )}
                    <span className="truncate">{cat.name}</span>
                  </Link>
                  {cat.product_sub_categories && cat.product_sub_categories.length > 0 && (
                    <div className="grid gap-1">
                      {cat.product_sub_categories
                        .filter((sub) => sub.name.toLowerCase() !== "services")
                        .map((sub) => (
                          <Link
                            key={sub.id}
                            href={`/products/?sub_category_id=${sub.id}`}
                            className="text-sm text-gray-600 hover:text-[#e67817] transition-colors truncate"
                          >
                            {sub.name}
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              ))}

              {services.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 text-base font-semibold text-gray-800">
                    <span className="h-8 w-8 rounded-lg bg-[#e3f2ff] inline-flex items-center justify-center text-[#1d4ed8] text-sm font-bold">S</span>
                    <span>Services</span>
                  </div>
                  <div className="grid gap-1">
                    {services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services?query=${service.name}`}
                        className="text-sm text-gray-600 hover:text-[#e67817] transition-colors truncate"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;