import React from "react";
import VehicleProduct from "@/components/VehicleProduct";
import ListingProduct from "@/components/ListingProduct";
import StoreProducts from "@/components/StoreProducts";
import { Store } from "@/types/store";

async function getStoreData(id: string, search: string = "") {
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
    // Determine the correct API endpoint based on store's product category
    const productCategory = store.product_categories.name.toLowerCase();
    let apiUrl;
    if (productCategory === 'vehicles') {
      apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/vehicles?store_id=${id}${search ? `&query=${encodeURIComponent(search)}` : ''}`;
    } else if (productCategory === 'real estate' || productCategory === 'properties') {
      apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/listings?store_id=${id}${search ? `&query=${encodeURIComponent(search)}` : ''}`;
    } else {
      apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/products?store=${id}${search ? `&query=${encodeURIComponent(search)}` : ''}`;
    }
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
    return { 
      store, 
      products: data,
      productType: store.product_categories.name.toLowerCase()
    };
  } catch (error) {
    throw error;
  }
}


export default async function StorePage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams?: Promise<{ [key: string]: string }> }) {
  try {
    const { id } = await params;
    const searchObj = searchParams ? await searchParams : {};
    const search = searchObj.search || "";
    const { store, products, productType } = await getStoreData(id, search);

    return (
      <main className="container mx-auto px-4 py-8 pt-28">
        <form className="flex items-center gap-2 mb-6" method="GET">
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Search..."
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange w-64"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-orange text-white font-semibold hover:bg-orange transition-colors"
          >
            Search
          </button>
        </form>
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