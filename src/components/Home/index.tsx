"use client";
import React, { useEffect, useState } from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Brands from "./Brands";
import StoreTypes from "./StoreTypes";
import ClickBanners from "./ClickBanners";
import Sidebar from "./Sidebar";

interface HomeProps {
  serviceCategories: any[];
  productCategories: any[];
  brands: any[];
  featuredProducts: any[];
  banners: any[];
  categories: any[];
  clickBanners: any[];
  bottomBanners: any[];
}

const Home = ({
  serviceCategories,
  productCategories,
  brands,
  featuredProducts,
  banners,
  categories,
  clickBanners,
}: HomeProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
 <main className="pt-[72px]">
  <div className="grid grid-cols-1 md:grid-cols-[250px_minmax(0,1fr)] gap-0 relative">
    <div className="pl-1 hidden md:block">
      <Sidebar
        services={serviceCategories}
        productCategories={productCategories}
      />
    </div>
    <div className="px-4 md:px-6">
      <Hero banners={banners} />
      <ClickBanners banners={clickBanners} />
      <StoreTypes />
      <FeaturedProducts products={featuredProducts} />
      <Categories categories={categories} />
      <Brands brands={brands} />
    </div>
  </div>
</main>

  );
};

export default Home;
