"use client";
import React, { useEffect, useState } from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Brands from "./Brands";
import StoreTypes from "./StoreTypes";
import ClickBanners from "./ClickBanners";

interface HomeProps {
  brands: any[];
  featuredProducts: any[];
  banners: any[];
  categories: any[];
  clickBanners: any[];
}

const Home = ({ brands, featuredProducts, banners, categories, clickBanners }: HomeProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Client-side logging with data validation
    console.log("[Client] Props received:", {
      hasBrands: Array.isArray(brands),
      brandsLength: brands?.length,
      hasProducts: Array.isArray(featuredProducts),
      productsLength: featuredProducts?.length,
      hasBanners: Array.isArray(banners),
      bannersLength: banners?.length,
      hasCategories: Array.isArray(categories),
      categoriesLength: categories?.length,
      hasClickBanners: Array.isArray(clickBanners),
      clickBannersLength: clickBanners?.length
    });

    // Log full data
    console.log("[Client] Full data:", {
      brands,
      featuredProducts,
      banners,
      categories,
      clickBanners
    });

    // Log sample items
    console.log("[Client] Sample items:", {
      firstBrand: brands?.[0],
      firstProduct: featuredProducts?.[0],
      firstBanner: banners?.[0],
      firstCategory: categories?.[0]
    });

    // Set loading to false after data is processed
    setIsLoading(false);
  }, [brands, featuredProducts, banners, categories, clickBanners]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold text-gray-600">Loading...</h2>
      </div>
    );
  }

  // Validate data before rendering
  if (!Array.isArray(brands) || !Array.isArray(featuredProducts) || 
      !Array.isArray(banners) || !Array.isArray(categories)) {
    console.error("[Client] Invalid data received:", {
      brands: typeof brands,
      featuredProducts: typeof featuredProducts,
      banners: typeof banners,
      categories: typeof categories
    });
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold text-red-600">Invalid data received</h1>
        <p className="text-gray-600">Please try refreshing the page</p>
      </div>
    );
  }

  return (
    <main>
      <Hero banners={banners} />
      <ClickBanners banners={clickBanners} />
      <StoreTypes />
      <FeaturedProducts products={featuredProducts} />
      <Categories categories={categories} />
      <Brands brands={brands} />
    </main>
  );
};

export default Home;
