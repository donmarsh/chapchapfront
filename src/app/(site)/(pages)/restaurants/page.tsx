"use client";

import React from "react";
import useSWR from "swr";
import { useSearchParams, useRouter } from "next/navigation";
import Link from 'next/link';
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

  const { data: response, error, isLoading } = useSWR<{ data?: Store[]; pagination?: any }>(queryString, fetcher);

  const stores = response?.data ?? [];
  console.log(stores);
  const pagination = response?.pagination ?? { total: 0, limit: 20, offset: 0, hasMore: false };

  // Pagination calculation
  const currentOffset = Number(searchParams.get('offset')) || pagination.offset || 0;
  const currentLimit = Number(searchParams.get('limit')) || pagination.limit || 20;
  const prevOffset = Math.max(0, currentOffset - currentLimit);
  const nextOffset = currentOffset + currentLimit;
  const hasPrev = currentOffset > 0;
  const hasNext = nextOffset < pagination.total;

  const getPageLink = (offset: number) => {
    const newParams = new URLSearchParams();
    // preserve existing params
    searchParams.forEach((value, key) => {
      newParams.append(key, value);
    });
    newParams.set('category', 'Restaurants');
    newParams.set('offset', String(offset));
    newParams.set('limit', String(currentLimit));
    return `/restaurants?${newParams.toString()}`;
  };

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
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {stores?.map((store) => (
              <RestaurantItem key={store.id} store={store} />
          ))}
        </div>
        {pagination.total > currentLimit && (
          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="text-gray-500 text-sm text-center">
              Showing {currentOffset + 1} - {Math.min(currentOffset + stores.length, pagination.total)} of {pagination.total} restaurants
            </div>
            <div className="flex gap-2">
              <Link
                href={getPageLink(prevOffset)}
                className={`px-4 py-2 rounded bg-gray-200 text-gray-700 ${!hasPrev ? 'opacity-50 pointer-events-none' : ''}`}
                aria-disabled={!hasPrev}
              >
                Previous
              </Link>
              <Link
                href={getPageLink(nextOffset)}
                className={`px-4 py-2 rounded bg-gray-200 text-gray-700 ${!hasNext ? 'opacity-50 pointer-events-none' : ''}`}
                aria-disabled={!hasNext}
              >
                Next
              </Link>
            </div>
          </div>
        )}
      </div>
  );
};

export default RestaurantsPage;
