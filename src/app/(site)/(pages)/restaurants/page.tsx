"use client";

import React from "react";
import useSWR from "swr";
import { useSearchParams, useRouter } from "next/navigation";
import RestaurantItem from "@/components/Restaurant";
import { Store } from "@/types/store";
import { fetcher } from "@/utils/fetcher";

const RestaurantsPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Generate the query string based on searchParams
  const queryString = React.useMemo(() => {
    const params = new URLSearchParams();
    searchParams.forEach((value, key) => {
      params.append(key, value);
    });
    params.append("category", "Restaurants");
    return `/api/stores${params.toString() ? `?${params.toString()}` : ""}`;
  }, [searchParams]);

  const { data: stores, error, isLoading } = useSWR<Store[]>(queryString, fetcher);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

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

        <h1 className="text-3xl font-bold mb-6">Restaurants</h1>
        <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stores?.map((store) => (
              <RestaurantItem key={store.id} store={store} />
          ))}
        </div>
      </div>
  );
};

export default RestaurantsPage;
