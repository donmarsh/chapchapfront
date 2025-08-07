"use client";
import React, { useEffect, useState } from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Brands from "./Brands";
import StoreTypes from "./StoreTypes";
import ClickBanners from "./ClickBanners";
import Sidebar from "./Sidebar";
import SideBanners from "./SideBanners";

interface HomeProps {
  serviceCategories: any[];
  productCategories: any[];
  brands: any[];
  featuredProducts: any[];
  banners: any[];
  categories: any[];
  clickBanners: any[];
  bottomBanners: any[];
  sideBanners: any[];
}

const Home = ({
  serviceCategories,
  productCategories,
  brands,
  featuredProducts,
  banners,
  categories,
  clickBanners,
  bottomBanners,
  sideBanners
}: HomeProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
 <main className="pt-20 md:pt-22 lg:pt-12">
  <div className="grid grid-cols-1 md:grid-cols-[250px_minmax(0,1fr)] gap-0 relative">
    <button
      aria-label="Open menu"
      className="md:hidden p-2 max-w-[50px] rounded-lg bg-white border shadow text-gray-700 mr-1"
      onClick={() => setMobileOpen(true)}
    >
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
      </button>
    
    <div className="pl-1 flex flex-col gap-4">
      <Sidebar
        services={serviceCategories}
        productCategories={productCategories}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div className="hidden md:block">
        <SideBanners banners={sideBanners} />
      </div>
    </div>
    <div className="px-4 md:px-6">
      <Hero banners={banners} />
      <ClickBanners banners={clickBanners} />
      <StoreTypes />
       <Categories categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <Brands brands={brands} />
    </div>
  </div>
</main>

  );
};

export default Home;
