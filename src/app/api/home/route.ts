import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function GET() {
  try {
    
    // Fetch all data in parallel
    const [servicesCategoriesResponse, productCategoriesResponse, brandsResponse, latestProductsResponse, featuredProductsResponse, featuredStoresResponse, topBannersResponse, clickBannersResponse,bottomBannersResponse, categoriesResponse, sideBannersResponse] = await Promise.all([
      fetch(`${API_URL}/services`),
      fetch(`${API_URL}/product-categories`),
      fetch(`${API_URL}/brands?featured=true`),
      fetch(`${API_URL}/products?latest=true&limit=10`),
      fetch(`${API_URL}/products/featured`),
      fetch(`${API_URL}/featured-stores?include_stores=true`),
      fetch(`${API_URL}/banners?banner_type=1`),
      fetch(`${API_URL}/banners?banner_type=2`),
      fetch(`${API_URL}/banners?banner_type=3`),
      fetch(`${API_URL}/product-categories?featured=true`),
      fetch(`${API_URL}/banners?banner_type=4`), 
    ]);

    

    // Parse responses
    const [serviceCategories, productCategories, brands, latestProducts, featuredProducts, featuredStores, topBanners, clickBanners, bottomBanners, categories, sideBanners] = await Promise.all([
      servicesCategoriesResponse.json(),
      productCategoriesResponse.json(),
      brandsResponse.json(),
      latestProductsResponse.json(),
      featuredProductsResponse.json(),
      featuredStoresResponse.json(),
      topBannersResponse.json(),
      clickBannersResponse.json(),
      bottomBannersResponse.json(),
      categoriesResponse.json(),
      sideBannersResponse.json()
    ]);

    return NextResponse.json({
      serviceCategories,
      productCategories,
      brands,
      latestProducts: latestProducts.data,
      featuredProducts,
      featuredStores: featuredStores.data,
      topBanners,
      clickBanners,
      bottomBanners,
      categories,
      sideBanners
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch home data" },
      { status: 500 }
    );
  }
} 