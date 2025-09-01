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
  const [searchInput, setSearchInput] = useState(searchParams.get("query") || "");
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


  // Pagination state, sync with URL params
  const [offset, setOffset] = useState(() => {
    const urlOffset = parseInt(searchParams.get("offset") || "0", 10);
    return isNaN(urlOffset) ? 0 : urlOffset;
  });
  const [limit, setLimit] = useState(() => {
    const urlLimit = parseInt(searchParams.get("limit") || "20", 10);
    return isNaN(urlLimit) ? 20 : urlLimit;
  });

    // Update offset and limit if URL changes (e.g. browser navigation), but avoid infinite loop on local set
    const lastUrlVals = React.useRef({ offset, limit });
    React.useEffect(() => {
      const urlOffset = parseInt(searchParams.get("offset") || "0", 10);
      const urlLimit = parseInt(searchParams.get("limit") || "20", 10);
      // Only update if changed by navigation, not by local button press
      if (
        (!isNaN(urlOffset) && urlOffset !== lastUrlVals.current.offset) ||
        (!isNaN(urlLimit) && urlLimit !== lastUrlVals.current.limit)
      ) {
        if (!isNaN(urlOffset) && urlOffset !== offset) setOffset(urlOffset);
        if (!isNaN(urlLimit) && urlLimit !== limit) setLimit(urlLimit);
        lastUrlVals.current = { offset: urlOffset, limit: urlLimit };
      }
    }, [searchParams, offset, limit]);

  // Construct dynamic query string for stores with pagination
  const getStoreUrl = (q: string, c: string, o: number, l: number) => {
    const params = new URLSearchParams();
    if (q) params.append("query", q);
    if (c && c !== "All Categories") params.append("category", c);
    params.append("offset", String(parseInt(o.toString(), 10)));
    params.append("limit", String(parseInt(l.toString(), 10)));
    return `/api/stores?${params.toString()}`;
  };

  const storeUrl = getStoreUrl(query, category, offset, limit);
  const {
    data: storesResponse,
    error: storeError,
    isLoading,
  } = useSWR(storeUrl, fetcher);

  const stores = (storesResponse as { data: Store[]; pagination?: any })?.data || [];
  const pagination = (storesResponse as { data: Store[]; pagination?: any })?.pagination;
  console.log(stores);
  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value === "All Categories" ? "" : e.target.value);
  };

  const handleFilter = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(searchInput); // Only update query state on submit
    setOffset(0); // Reset to first page on filter
    // Optionally update the URL for shareability, but do NOT add offset/limit
    const params = new URLSearchParams();
    if (searchInput) params.append("query", searchInput);
    if (category && category !== "All Categories") params.append("category", category);
    router.replace(`?${params.toString()}`);
    mutate(storeUrl);
  };

  const handlePrev = () => {
    if (offset - limit >= 0) {
      setOffset(offset - limit);
    }
  };

  const handleNext = () => {
    if (pagination && offset + limit < pagination.total) {
      setOffset(offset + limit);
    }
  };

  // Keep offset in sync with backend pagination (e.g. if filter changes and backend returns fewer pages)
  React.useEffect(() => {
    if (pagination && offset >= pagination.total && pagination.total > 0) {
      setOffset(Math.max(0, pagination.total - limit));
    }
  }, [pagination, offset, limit]);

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
          value={searchInput}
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
        {stores && stores.length > 0 && !isLoading ? (
          stores.map((store) => <StoreItem key={store.id} store={store} />)
        ) : (
          <div className="col-span-full text-center text-gray-500 py-12 text-lg">
            {isLoading ? 'Loading stores...' : 'No stores found matching your criteria.'}
          </div>
        )}
      </div>
      {/* Pagination controls */}
      {pagination && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <div className="text-gray-500 text-sm text-center">
            Showing {offset + 1} - {Math.min(offset + stores.length, pagination.total)} of {pagination.total} stores
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={offset === 0}
              className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={handleNext}
              disabled={offset + limit >= pagination.total}
              className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoresPage;
