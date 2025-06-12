import React from "react";
import VehicleProduct from "@/components/VehicleProduct";
import ListingProduct from "@/components/ListingProduct";
import StoreProducts from "@/components/StoreProducts";
import { Store } from "@/types/store";

async function getStoreData(id: string) {
  try {
    // Fetch store details
    const host = process.env.NEXT_PUBLIC_HOST_URL;
    const storeUrl = `${host}/api/stores/${id}`;
    const storeResponse = await fetch(`${storeUrl}`, {
      cache: 'no-store'
    });

    if (!storeResponse.ok) {
      throw new Error(`Failed to fetch store: ${storeResponse.statusText}`);
    }

    const store = await storeResponse.json();
    console.log(store.product_categories.name);
    // Determine the correct API endpoint based on store's product category
    const productCategory = store.product_categories.name.toLowerCase();
    let apiUrl;
    
    if (productCategory === 'vehicles') {
      apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/vehicles?store_id=${id}`;
    } else if (productCategory === 'real estate' || productCategory === 'properties') {
      apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/listings?store_id=${id}`;
    } else {
      apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/products?store=${id}`;
    }
    console.log(apiUrl);
    const productsResponse = await fetch(apiUrl, {
      cache: 'no-store'
    });

    if (!productsResponse.ok) {
      throw new Error(`Failed to fetch data: ${productsResponse.statusText}`);
    }

    var data = await productsResponse.json();
    if(productCategory=='real estate' || productCategory=='properties') {
      data = data.data;
    }
    console.log(data);
    return { 
      store, 
      products: data,
      productType: store.product_categories.name.toLowerCase()
    };
  } catch (error) {
    throw error;
  }
}

export default async function StorePage({ params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { store, products, productType } = await getStoreData(id);
    console  
    return (
      <main className="container mx-auto px-4 py-8">
        {productType === 'vehicles' ? (
          <VehicleProduct store={store} items={products} />
        ) : productType === 'real estate' ? (
          <ListingProduct store={store} items={products} />
        ) : (
          <StoreProducts store={store} products={products} />
        )}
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
