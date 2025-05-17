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
    logger.info('Fetching data from API');
    // Use absolute URL for server-side fetch
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
    const host = process.env.VERCEL_URL || process.env.NEXT_PUBLIC_VERCEL_URL || 'localhost:3000';
    const apiUrl = `${protocol}://${host}/api/home`;
    
    logger.info('API URL', { apiUrl });
    const res = await fetch(apiUrl, { 
      cache: "no-store",
      next: { revalidate: 0 }
    });
    
    if (!res.ok) {
      logger.info('API response not ok', { status: res.status });
      throw new Error('Failed to fetch home data');
    }
    const data = await res.json();

    // Validate data structure
    if (!data || typeof data !== 'object') {
      logger.error('Invalid data structure', { type: typeof data });
      throw new Error('Invalid data structure received from API');
    }

    // Ensure all required arrays exist
    const { brands, featuredProducts, banners, categories } = data;
    if (!Array.isArray(brands) || !Array.isArray(featuredProducts) || 
        !Array.isArray(banners) || !Array.isArray(categories)) {
      logger.error('Missing required arrays', {
        brands: Array.isArray(brands),
        featuredProducts: Array.isArray(featuredProducts),
        banners: Array.isArray(banners),
        categories: Array.isArray(categories)
      });
      throw new Error('Missing required data arrays');
    }

    logger.info('Data validation successful');
    return data;
  } catch (error) {
    logger.error('Error in getHomeData', error);
    throw error;
  }
}

export default async function HomePage() {
  try {
    logger.info('Starting to fetch home data');
    
    const { brands, featuredProducts, banners, categories } = await getHomeData();
    logger.info("here2");
    // Server-side logging with data validation
    logger.info('Data validation', {
      hasBrands: Array.isArray(brands),
      brandsLength: brands?.length,
      hasProducts: Array.isArray(featuredProducts),
      productsLength: featuredProducts?.length,
      hasBanners: Array.isArray(banners),
      bannersLength: banners?.length,
      hasCategories: Array.isArray(categories),
      categoriesLength: categories?.length
    });

    // Log sample items
    logger.debug('Sample items', {
      firstBrand: brands?.[0],
      firstProduct: featuredProducts?.[0],
      firstBanner: banners?.[0],
      firstCategory: categories?.[0]
    });

    logger.info('Rendering Home component with data');
    return (
      <main>
        <Home 
          brands={brands}
          featuredProducts={featuredProducts}
          banners={banners}
          categories={categories}
        />
      </main>
    );
  } catch (error) {
    // Server-side error logging
    logger.error('Error in HomePage', error);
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
