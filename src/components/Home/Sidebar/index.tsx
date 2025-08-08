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
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const [hoverServices, setHoverServices] = useState(false);
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, left: 0 });
  const [servicesPosition, setServicesPosition] = useState({ top: 0, left: 0 });
  // Separate timeouts for category and services submenus
  const [categoryHideTimeout, setCategoryHideTimeout] = useState<NodeJS.Timeout | null>(null);
  const [servicesHideTimeout, setServicesHideTimeout] = useState<NodeJS.Timeout | null>(null);
  const categoryRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  

  const clearCategoryTimeout = () => {
    if (categoryHideTimeout) clearTimeout(categoryHideTimeout);
    setCategoryHideTimeout(null);
  };

  const clearServicesTimeout = () => {
    if (servicesHideTimeout) clearTimeout(servicesHideTimeout);
    setServicesHideTimeout(null);
  };

  const handleCategoryHover = (categoryId: number, event: React.MouseEvent) => {
    // Clear ALL timeouts to prevent interference
    clearCategoryTimeout();
    clearServicesTimeout();
    
    if (sidebarRef.current) {
      const sidebarRect = sidebarRef.current.getBoundingClientRect();
      const rect = event.currentTarget.getBoundingClientRect();
      setSubmenuPosition({
        top: sidebarRect.top,
        left: rect.right + 8
      });
    }
    
    // Show the category submenu
    setHoveredCategory(categoryId);
    
    // Hide services submenu if it's showing
    if (hoverServices) {
      setHoverServices(false);
    }
  };

  const handleCategoryLeave = () => {
    clearCategoryTimeout();
    // Increase delay to allow moving between categories
    setCategoryHideTimeout(setTimeout(() => setHoveredCategory(null), 200));
  };

  const handleSubmenuEnter = () => {
    clearCategoryTimeout();
  };
  
  const handleSubmenuLeave = () => {
    setCategoryHideTimeout(setTimeout(() => setHoveredCategory(null), 200));
  };

  const handleServicesHover = (event: React.MouseEvent) => {
    // Clear ALL timeouts to prevent interference
    clearServicesTimeout();
    clearCategoryTimeout();
    
    if (sidebarRef.current) {
      const sidebarRect = sidebarRef.current.getBoundingClientRect();
      const rect = event.currentTarget.getBoundingClientRect();
      setServicesPosition({
        top: sidebarRect.top,
        left: rect.right + 8
      });
    }
    
    // Immediately show the services submenu
    setHoverServices(true);
    
    // Hide category submenu if it's showing
    if (hoveredCategory) {
      setHoveredCategory(null);
    }
  };
  
  const handleServicesLeave = () => {
    clearServicesTimeout();
    // Increase delay to allow moving between menu items
    setServicesHideTimeout(setTimeout(() => setHoverServices(false), 200));
  };
  
  const handleServicesMenuEnter = () => {
    clearServicesTimeout();
  };
  
  const handleServicesMenuLeave = () => {
    setServicesHideTimeout(setTimeout(() => setHoverServices(false), 200));
  };


  // Overlay for mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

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
              onMouseEnter={handleServicesHover}
              onMouseLeave={handleServicesLeave}
              className="relative group mt-4"
            >
              <div className="px-4 pb-2 text-sm text-gray-500 font-semibold">Services</div>
              <button
                className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all relative ${
                  hoverServices ? "bg-[#e3eaf5] text-blue-600 shadow font-semibold" : "hover:bg-[#e3eaf5] text-gray-800"
                }`}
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
      {/* Desktop sidebar */}
      <aside
        ref={sidebarRef}
        className="w-[250px] h-[640px] bg-[#f7fafd] border shadow-md rounded-2xl overflow-hidden hidden md:block"
      >
        <div className="overflow-y-scroll h-full py-2 scrollbar-hide">
          <div className="px-4 pb-2 text-sm text-gray-500 font-semibold">Categories</div>
          <div 
            onMouseEnter={() => { clearCategoryTimeout(); }}
            onMouseLeave={() => { if (hoveredCategory) { setCategoryHideTimeout(setTimeout(() => setHoveredCategory(null), 200)); } }}
          >
            <>
              {productCategories
                .filter((cat) => !["services", "real estate"].includes(cat.name.toLowerCase()))
                .map((cat) => (
                  <div
                    key={cat.id}
                    ref={(el) => { categoryRefs.current[cat.id] = el; }}
                    onMouseEnter={(e) => handleCategoryHover(cat.id, e)}
                    className="relative group"
                  >
                    <Link
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all relative ${
                        hoveredCategory === cat.id ? "bg-[#e3eaf5] text-blue-600 shadow font-semibold" : "hover:bg-[#e3eaf5] text-gray-800"
                      }`}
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
                      {cat.product_sub_categories && cat.product_sub_categories.length > 0 && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      )}
                    </Link>
                  </div>
                ))}
            </>
          </div>
          {/* Services Section */}
          <div
            onMouseEnter={handleServicesHover}
            onMouseLeave={handleServicesLeave}
            className="relative group mt-4"
          >
            <div className="px-4 pb-2 text-sm text-gray-500 font-semibold">Services</div>
            <button
              className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all relative ${
                hoverServices ? "bg-[#e3eaf5] text-blue-600 shadow font-semibold" : "hover:bg-[#e3eaf5] text-gray-800"
              }`}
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

      {/* Category Submenu Portal */}
      {hoveredCategory && (
        (() => {
          const category = productCategories.find(cat => cat.id === hoveredCategory);
          const hasSubCategories = category?.product_sub_categories && category.product_sub_categories.length > 0;
          
          if (!hasSubCategories) return null;
          
          return (
            <div
              className="fixed bg-white border rounded-2xl shadow-xl py-2 w-[250px] h-[640px] overflow-y-scroll scrollbar-hide"
              style={{
                top: `${submenuPosition.top}px`,
                left: `${submenuPosition.left}px`,
                zIndex: 9999
              }}
              onMouseEnter={handleSubmenuEnter}
              onMouseLeave={handleSubmenuLeave}
            >
              {category.product_sub_categories.map((sub) => (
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
          );
        })()
      )}

      {/* Services Submenu Portal */}
      {hoverServices && services.length > 0 && (
        <div
          className="fixed bg-white border rounded-2xl shadow-xl py-2 w-[250px] h-[640px] overflow-y-scroll scrollbar-hide"
          style={{
            top: `${servicesPosition.top}px`,
            left: `${servicesPosition.left}px`,
            zIndex: 9999
          }}
          onMouseEnter={handleServicesMenuEnter}
          onMouseLeave={handleServicesMenuLeave}
        >
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services?query=${service.name}`}
              className="flex items-center px-4 py-3 text-sm hover:bg-[#e3eaf5] text-gray-700 hover:text-orange-600 transition-colors"
            >
              {service.icon && <span className="mr-3">{service.icon}</span>}
              <span className="flex-1 truncate">{service.name}</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default Sidebar;