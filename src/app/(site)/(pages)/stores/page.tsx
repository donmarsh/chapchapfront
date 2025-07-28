"use client";
import React, { useEffect, useState } from "react";
import StoreItem from "@/components/Store";
import { Store } from "@/types/store";
import { useSearchParams, useRouter } from "next/navigation";
import { Category } from "@/types/category";



const StoresPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  // Fetch product categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true);
      try {
        const res = await fetch('/api/product-categories');
        if (!res.ok) throw new Error('Failed to fetch categories');
        const data = await res.json();
            setCategories([{ id: 0, name: 'All Categories' }, ...data]);
      } catch (e) {
        setCategories([{
          id: 0, 
          name: 'All Categories',
          image_url: "",
          created_at: "",
          updated_at: "",
          deleted_at: ""
        }]);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);
  
  const [query, setQuery] = useState(searchParams.get('query') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const params = new URLSearchParams();
        if (query) params.append('query', query);
        if (category) params.append('category', category);
        searchParams.forEach((value, key) => {
          if (key !== 'query' && key !== 'category') {
            params.append(key, value);
          }
        });
        const url = `/api/stores${params.toString() ? `?${params.toString()}` : ''}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Failed to fetch stores");
        }
        const data = await response.json();
        setStores(data);
        
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred while fetching stores");
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Handlers for input changes
  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === 'All Categories') {
      setCategory('');
    } else {
      setCategory(e.target.value);
    }
  };

  // Handler for filter submit
  const handleFilter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (category && category !== 'All Categories') params.append('category', category);
    searchParams.forEach((value, key) => {
      if (key !== 'query' && key !== 'category') {
        params.append(key, value);
      }
    });
    router.replace(`?${params.toString()}`);
    try {
      const url = `/api/stores${params.toString() ? `?${params.toString()}` : ''}`;
      console.log("Fetching stores from:", url);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch stores");
      }
      const data = await response.json();
      setStores(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while fetching stores");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="max-w-[1170px] mx-auto pt-24 px-4 sm:px-4 md:pt-8 lg:px-4 py-6">
      <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-4 mb-6 items-center">
        <input
          type="text"
          placeholder="Search stores..."
          value={query}
          onChange={handleQueryChange}
          className="border border-gray-300 focus:outline-none focus:border-orange rounded px-3 py-2 w-full md:w-64"
        />
        <select
          value={category}
          onChange={handleCategoryChange}
          className="border border-gray-300 focus:outline-none focus:border-orange rounded px-3 py-2 w-full md:w-64"
        >
        {categoriesLoading ? (
          <option>Loading...</option>
        ) : (
          categories.map((cat) => (
            <option key={cat.id} value={cat.name}>{cat.name}</option>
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
      <button
        onClick={() => router.back()}
        className="mb-4 text-orange hover:text-orange-dark font-medium flex items-center"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>
      <h1 className="text-3xl font-bold mb-6">Stores</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-6 gap-2">
        {stores.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 py-12 text-lg">
            No stores found matching your criteria.
          </div>
        ) : (
          stores.map((store) => (
            <StoreItem key={store.id} store={store} />
          ))
        )}
      </div>
    </div>
  );
};

export default StoresPage;
