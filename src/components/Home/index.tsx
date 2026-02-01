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
  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <main className="pt-20 md:pt-22 lg:pt-12">
      <div className="px-2 md:px-6 flex flex-col gap-2 max-w-[1440px] mx-auto">
        <div className="flex items-start gap-2 px-0 lg:px-0 sm:px-4">
          <button
            aria-label="Open menu"
            className="md:hidden p-2 w-10 h-10 rounded-lg bg-white border shadow text-gray-700"
            onClick={() => setMobileOpen(true)}
          >
            <HiMenu className="w-5 h-5" />
          </button>
          <Sidebar
            services={serviceCategories}
            productCategories={productCategories}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
          />
          {/* <div className="hidden md:block">
            <SideBanners banners={sideBanners} />
          </div> */}
        </div>

        <div className="flex flex-col gap-2">
          <Categories categories={categories} />
          <Hero banners={banners} />
          <ClickBanners banners={clickBanners} />
          <StoreTypes />
          <LatestProducts products={latestProducts} />
          <FeaturedStores featuredStores={featuredStores} />
          <FeaturedProducts products={featuredProducts} />
          <Brands brands={brands} />
        </div>
      </div>
    </main>
  );
};

export default Home;
