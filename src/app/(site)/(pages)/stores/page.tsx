"use client";
import React, { useState } from "react";
import useSWR, { mutate } from "swr";
import StoreItem from "@/components/Store";
import { Store } from "@/types/store";
import { useSearchParams, useRouter } from "next/navigation";
import { Category } from "@/types/category";
import { fetcher } from '@/utils/fetcher';


const StoresPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("query") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");

  const categoryUrl = "/api/product-categories";

  const {
    data: categoriesRaw,
    isLoading: categoriesLoading,
    error: categoryError,
  } = useSWR<Category[]>(categoryUrl, fetcher);

  const categories: Category[] = categoriesRaw
      ? [{  id: 0,
        name: 'All Categories',
        image_url: "",
        created_at: "",
        updated_at: "",
        deleted_at: "" }, ...categoriesRaw]
      : [
        {
          id: 0,
          name: "All Categories",
          image_url: "",
          created_at: "",
          updated_at: "",
          deleted_at: "",
        },
      ];

  // Construct dynamic query string for stores
  const storeParams = new URLSearchParams();
  if (query) storeParams.append("query", query);
  if (category && category !== "All Categories") storeParams.append("category", category);
  searchParams.forEach((value, key) => {
    if (key !== "query" && key !== "category") {
      storeParams.append(key, value);
    }
  });

  const storeUrl = `/api/stores${storeParams.toString() ? `?${storeParams.toString()}` : ""}`;

  const {
    data: stores,
    error: storeError,
    isLoading,
  } = useSWR<Store[]>(storeUrl, fetcher);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value === "All Categories" ? "" : e.target.value);
  };

  const handleFilter = async (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.append("query", query);
    if (category && category !== "All Categories") params.append("category", category);
    searchParams.forEach((value, key) => {
      if (key !== "query" && key !== "category") {
        params.append(key, value);
      }
    });
    router.replace(`?${params.toString()}`);
    // Revalidate SWR cache manually
    mutate(storeUrl);
  };

  if (isLoading) return <div>Loading...</div>;
  if (storeError) return <div>Error: {storeError.message}</div>;

  return (
      <div className="max-w-[1170px] container mx-auto px-4 py-8 pt-24 sm:pt-36 md:pt-24 lg:pt-8">
          <button
              onClick={() => router.push("/")}
              className="mb-4 text-orange hover:text-orange-dark font-medium flex items-center"
          >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
          </button>
        <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-4 mb-6 items-center">
          <input
              type="text"
              placeholder="Search stores..."
              value={query}
              onChange={handleQueryChange}
              className="border border-gray-300 focus:outline-none focus:border-orange rounded px-3 py-2 w-full md:w-64"
          />
          <select
              value={category || "All Categories"}
              onChange={handleCategoryChange}
              className="border border-gray-300 focus:outline-none focus:border-orange rounded px-3 py-2 w-full md:w-64"
          >
            {categoriesLoading ? (
                <option>Loading...</option>
            ) : (
                categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                ))
            )}
          </select>
          <button
              type="submit"
              className="bg-orange text-white px-4 py-2 rounded hover:bg-orange-dark font-semibold"
          >
            Filter
          </button>
        </form>



        <h1 className="text-3xl font-bold mb-6">Stores</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-2">
          {stores && stores.length > 0 ? (
              stores.map((store) => <StoreItem key={store.id} store={store} />)
          ) : (
              <div className="col-span-full text-center text-gray-500 py-12 text-lg">
                No stores found matching your criteria.
              </div>
          )}
        </div>
      </div>
  );
};

export default StoresPage;
