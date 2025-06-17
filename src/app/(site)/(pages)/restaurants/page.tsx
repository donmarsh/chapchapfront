"use client";
import React, { useEffect, useState } from "react";
import StoreItem from "@/components/Store";
import { Store } from "@/types/store";
import { useSearchParams, useRouter } from "next/navigation";
import RestaurantItem from "@/components/Restaurant";

const RestaurantsPage = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const fetchStores = async () => {
      try {
        // Get all query parameters
        const params = new URLSearchParams();
        
        // Add each search parameter to the URL
        searchParams.forEach((value, key) => {
          params.append(key, value);
          
        });
        params.append("category","Restaurants");
        // Construct the URL with query parameters
        const url = `/api/stores${params.toString() ? `?${params.toString()}` : ''}`;
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Failed to fetch stores");
        }
        const data = await response.json();
        setStores(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, [searchParams]); // Re-fetch when search params change

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => router.back()}
        className="mb-4 text-orange hover:text-orange-dark font-medium flex items-center"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>
      <h1 className="text-3xl font-bold mb-6">Restaurants</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map((store) => (
          <RestaurantItem key={store.id} store={store} />
        ))}
      </div>
    </div>
  );
};

export default RestaurantsPage;
