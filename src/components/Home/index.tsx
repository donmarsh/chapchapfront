"use client";
import React, { useEffect, useState } from "react";
import { HiMenu } from "react-icons/hi";
import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Brands from "./Brands";
import StoreTypes from "./StoreTypes";
import ClickBanners from "./ClickBanners";
import Sidebar from "./Sidebar";
import SideBanners from "./SideBanners";
import FeaturedStores from "./FeaturedStores";
import LatestProducts from "./LatestProducts";

interface HomeProps {
  serviceCategories: any[];
  productCategories: any[];
  brands: any[];
  latestProducts: any[];
  featuredProducts: any[];
  featuredStores: any[];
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
  latestProducts,
  featuredProducts,
  featuredStores,
  banners,
  categories,
  clickBanners,
  bottomBanners,
  sideBanners
}: HomeProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  console.log("Featured Stores:", featuredStores);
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
      className="md:hidden p-2 w-10 mb-1 h-10 rounded-lg bg-white border shadow text-gray-700 mr-1"
      onClick={() => setMobileOpen(true)}
    >
        <HiMenu className="w-5 h-5" />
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
      <LatestProducts products={latestProducts} />
      <FeaturedStores featuredStores={featuredStores} />
      <Categories categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <Brands brands={brands} />
    </div>
  </div>
</main>

  );
};

export default Home;
