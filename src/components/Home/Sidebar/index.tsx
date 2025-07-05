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
}

const Sidebar: React.FC<SidebarProps> = ({ productCategories, services }) => {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const [hoverServices, setHoverServices] = useState(false);
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, left: 0 });
  const [servicesPosition, setServicesPosition] = useState({ top: 0, left: 0 });
  const categoryRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  
  console.log(productCategories);

  const handleCategoryHover = (categoryId: number, event: React.MouseEvent) => {
    if (sidebarRef.current) {
      const sidebarRect = sidebarRef.current.getBoundingClientRect();
      const rect = event.currentTarget.getBoundingClientRect();
      setSubmenuPosition({
        top: sidebarRect.top,
        left: rect.right + 8
      });
    }
    setHoveredCategory(categoryId);
    setHoverServices(false);
  };

  const handleServicesHover = (event: React.MouseEvent) => {
    if (sidebarRef.current) {
      const sidebarRect = sidebarRef.current.getBoundingClientRect();
      const rect = event.currentTarget.getBoundingClientRect();
      setServicesPosition({
        top: sidebarRect.top,
        left: rect.right + 8
      });
    }
    setHoverServices(true);
    setHoveredCategory(null);
  };
  
  return (
    <>
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;  /* Internet Explorer 10+ */
          scrollbar-width: none;  /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;  /* Safari and Chrome */
        }
      `}</style>
      
      <aside 
        ref={sidebarRef}
        className="w-[250px] h-[640px] bg-[#f7fafd] border shadow-md rounded-2xl overflow-hidden"
      >
        <div className="overflow-y-scroll h-full py-2 scrollbar-hide">
          <div className="px-4 pb-2 text-sm text-gray-500 font-semibold">Categories</div>

          {productCategories
            .filter((cat) => cat.name.toLowerCase() !== "services")
            .map((cat) => (
            <div
              key={cat.id}
              ref={(el) => { categoryRefs.current[cat.id] = el; }}
              onMouseEnter={(e) => handleCategoryHover(cat.id, e)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="relative group"
            >
              <Link
                href={`/products?category=${encodeURIComponent(cat.name)}`}
                className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all ${
                  hoveredCategory === cat.id ? "bg-white text-blue-600 shadow font-semibold" : "hover:bg-[#eaf1fb] text-gray-800"
                }`}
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
                  <i className="pi pi-chevron-right text-gray-400 ml-2" />
                )}
              </Link>
            </div>
          ))}

          {/* Services Section */}
          <div
            ref={servicesRef}
            onMouseEnter={handleServicesHover}
            onMouseLeave={() => setHoverServices(false)}
            className="relative group mt-4"
          >
            <div className="px-4 pb-2 text-sm text-gray-500 font-semibold">Services</div>
            <button
              className={`flex items-center w-full px-4 py-3 text-sm text-left transition-all ${
                hoverServices ? "bg-white text-blue-600 shadow font-semibold" : "hover:bg-[#eaf1fb] text-gray-800"
              }`}
            >
              <span className="flex-1">All Services</span>
              <i className="pi pi-chevron-right text-gray-400 ml-2" />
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
              onMouseEnter={() => setHoveredCategory(hoveredCategory)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {category.product_sub_categories.map((sub) => (
              <Link
                key={sub.id}
                href={`/products/?sub_category_id=${sub.id}`}
                className="flex items-center px-4 py-3 text-sm hover:bg-[#f7fafd] text-gray-700 hover:text-orange-600 transition-colors"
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
          onMouseEnter={() => setHoverServices(true)}
          onMouseLeave={() => setHoverServices(false)}
        >
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/service/${service.id}`}
              className="flex items-center px-4 py-3 text-sm hover:bg-[#f7fafd] text-gray-700 hover:text-orange-600 transition-colors"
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