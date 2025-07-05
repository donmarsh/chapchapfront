import React from "react";
import { Metadata } from "next";
import Home from "@/components/Home";
import logger from "@/utils/logger";

export const metadata: Metadata = {
  title: "Home | ChapChap Mall",
  description: "Welcome to ChapChap Mall - Your one-stop shopping destination",
};

async function getHomeData() {
  try {
    // Use absolute URL for server-side fetch
    const host = process.env.NEXT_PUBLIC_HOST_URL;
    const apiUrl = `${host}/api/home`;
    
    const res = await fetch(apiUrl, { 
      cache: "no-store",
      next: { revalidate: 0 }
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch home data ${res.statusText}`);
    }
    const data = await res.json();
    console.log(data);
    logger.error('Fetched home data:', data);
    // Validate data structure
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid data structure received from API');
    }

    // Ensure all required arrays exist
    const { serviceCategories, productCategories, brands, featuredProducts, topBanners,clickBanners, bottomBanners, categories } = data;
    // Echo out for debugging
    logger.error('serviceCategories:', serviceCategories);
    logger.error('productCategories:', productCategories);
    
    if (!Array.isArray(brands) || !Array.isArray(featuredProducts) || 
        !Array.isArray(topBanners) || !Array.isArray(categories)) {
    
      throw new Error('Missing required data arrays');
    }
    return data;
  } catch (error) {
    throw error;
  }
}

export default async function HomePage() {
  try {
    
    const { serviceCategories, productCategories,  brands, featuredProducts, topBanners, clickBanners, bottomBanners, categories } = await getHomeData();
    // Server-side logging with data validation
  
    return (
      <main>
        <Home 
          serviceCategories={serviceCategories}
          productCategories={productCategories}
          brands={brands}
          featuredProducts={featuredProducts}
          banners={topBanners}
          categories={categories} 
          clickBanners={clickBanners}
          bottomBanners={bottomBanners}
        />
      </main>
    );
  } catch (error) {
    // Server-side error logging
    return (
      <main>
        <div className="text-center py-10">
          <h1 className="text-2xl font-bold text-red-600">Something went wrong</h1>
          <p className="text-gray-600">Please try again later</p>
        </div>
      </main>
    );
  }
}
