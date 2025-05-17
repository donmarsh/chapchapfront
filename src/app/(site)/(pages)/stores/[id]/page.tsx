import React from "react";
import StoreProducts from "@/components/StoreProducts";
import { Store } from "@/types/store";
import { Product } from "@/types/product";
import logger from "@/utils/logger";

async function getStoreData(id: string): Promise<{ store: Store; products: Product[] }> {
  try {
    // Fetch store details
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
    const host = process.env.VERCEL_URL || process.env.NEXT_PUBLIC_VERCEL_URL || 'localhost:3000';
    const storeUrl = `${protocol}://${host}/api/stores/${id}`;
    const storeResponse = await fetch(`${storeUrl}`, {
      cache: 'no-store'
    });

    if (!storeResponse.ok) {
      throw new Error(`Failed to fetch store: ${storeResponse.statusText}`);
    }

    const store = await storeResponse.json();

    // Fetch store products
    const productsUrl = `${protocol}://${host}/api/products?store=${id}`;
    const productsResponse = await fetch(`${productsUrl}`, {
      cache: 'no-store'
    });

    if (!productsResponse.ok) {
      throw new Error(`Failed to fetch products: ${productsResponse.statusText}`);
    }

    const products = await productsResponse.json();

    logger.info('Store data fetched successfully', {
      storeId: id,
      storeName: store.name,
      productCount: products.length
    });

    return { store, products };
  } catch (error) {
    logger.error('Error fetching store data:', {
      storeId: id,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
    throw error;
  }
}

export default async function StorePage({ params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { store, products } = await getStoreData(id);

    return (
      <main>
        <StoreProducts store={store} products={products} />
      </main>
    );
  } catch (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Error Loading Store</h1>
          <p className="text-red-500">
            {error instanceof Error 
              ? error.message 
              : 'An error occurred while loading the store. Please try again later.'}
          </p>
        </div>
      </div>
    );
  }
}
