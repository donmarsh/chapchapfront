import logger from "@/utils/logger";
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function GET() {
  try {
    //logger.info("[API] Fetching data from:", API_URL);
    
    // Fetch all data in parallel
    const [brandsResponse, featuredProductsResponse, bannersResponse, categoriesResponse] = await Promise.all([
      fetch(`${API_URL}/brands?featured=true`),
      fetch(`${API_URL}/products/featured`),
      fetch(`${API_URL}/banner-images`),
      fetch(`${API_URL}/product-categories?featured=true`),
    ]);

    

    // Parse responses
    const [brands, featuredProducts, banners, categories] = await Promise.all([
      brandsResponse.json(),
      featuredProductsResponse.json(),
      bannersResponse.json(),
      categoriesResponse.json()
    ]);

    

    return NextResponse.json({
      brands,
      featuredProducts,
      banners,
      categories
    });
  } catch (error) {
    //logger.error("[API] Error fetching home data:", error);
    return NextResponse.json(
      { error: "Failed to fetch home data" },
      { status: 500 }
    );
  }
} 