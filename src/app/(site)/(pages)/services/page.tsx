"use client";
import React, { useState } from "react";
import useSWR from "swr";
import { fetcher } from "@/utils/fetcher";
import Image from "next/image";
import { Store } from "@/types/store";
import { useRouter, useSearchParams } from "next/navigation";
import Link from 'next/link';

const ServicesPage = () => {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

  // initialize input from URL param
  React.useEffect(() => {
    const q = searchParams.get('query') || '';
    setSearch(q);
  }, [searchParams]);

  const buildApiKey = React.useMemo(() => {
    const params = new URLSearchParams();
    searchParams.forEach((value, key) => params.append(key, value));
    return `/api/services${params.toString() ? `?${params.toString()}` : ''}`;
  }, [searchParams]);

  const { data: response, error, isLoading } = useSWR<{ data?: Store[]; pagination?: any }>(buildApiKey, fetcher);
  const stores = response?.data ?? [];
  const pagination = response?.pagination ?? { total: 0, limit: 20, offset: 0, hasMore: false };

  const currentOffset = Number(searchParams.get('offset')) || pagination.offset || 0;
  const currentLimit = Number(searchParams.get('limit')) || pagination.limit || 20;

  const handleSearch = () => {
    const newParams = new URLSearchParams();
    // preserve other params
    searchParams.forEach((value, key) => newParams.append(key, value));
    if (search) newParams.set('query', search);
    else newParams.delete('query');
    newParams.set('offset', '0');
    newParams.set('limit', String(currentLimit));
    router.replace(`/services?${newParams.toString()}`);
  };

  const prevOffset = Math.max(0, currentOffset - currentLimit);
  const nextOffset = currentOffset + currentLimit;
  const hasPrev = currentOffset > 0;
  const hasNext = nextOffset < pagination.total;

  const getPageLink = (offset: number) => {
    const newParams = new URLSearchParams();
    searchParams.forEach((value, key) => newParams.append(key, value));
    if (search) newParams.set('query', search);
    newParams.set('offset', String(offset));
    newParams.set('limit', String(currentLimit));
    return `/services?${newParams.toString()}`;
  };

  return (
      <div className="container mx-auto px-4 py-8 pt-24 sm:pt-36 md:pt-24 lg:pt-8">
        <button
            onClick={() => router.push("/")}
            className="mb-4 text-orange hover:text-orange-dark font-medium flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <h1 className="text-2xl font-bold mb-4">Service Providers</h1>
        <div className="mb-4 flex items-center gap-2">
          <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Service or Store name..."
              className="w-full max-w-md border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange"
              onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
          />
          <button
              className="px-4 py-2 bg-orange text-white rounded border border-blue-600 hover:bg-blue-700 transition"
              onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {isLoading ? (
            <div>Loading...</div>
        ) : error ? (
            <div>Failed to load services.</div>
        ) : stores.length === 0 ? (
            <div>No Services found.</div>
        ) : (
            <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {stores.map((store) => (
                  <Link
                      key={store.id}
                      href={`/services/${store.id}`}
                      className="block p-4 border rounded shadow hover:border-orange hover:shadow-lg transition cursor-pointer"
                  >
                    {store.logoUrl && (
                        <div className="flex justify-center items-center mb-2 relative">
                          {store.is_verified && (
                              <span className="absolute top-2 right-2 z-10 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                      Verified
                    </span>
                          )}
                          <Image src={store.logoUrl} alt={store.name} width={200} height={200} className="object-contain" />
                        </div>
                    )}
                    <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
                      {store.name}
                      {typeof store.averageRating === 'number' && (
                          <span className="flex items-center text-yellow-500 text-base">
                    <svg className="w-4 h-4 mr-1" fill="#ff9800" viewBox="0 0 20 20"><path d="..."/></svg>
                            {store.averageRating.toFixed(1)}
                            <span className="text-gray-500 ml-1">({store.ratingsCount || 0})</span>
                  </span>
                      )}
                    </h2>
                    <div className="text-sm text-gray-600 mb-2">{store.description}</div>
                    <div className="text-xs text-gray-500 mb-1">County: {store.county?.countyName || "-"}</div>
                    <div className="text-xs text-gray-500 mb-1">Sub County: {store.sub_county?.subCounty || '-'}</div>
                    <div className="text-xs text-gray-500 mb-1">Services Offered:</div>
                    {store.store_services?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {store.store_services.map((ss) => (
                              <span key={ss.id} className="bg-blue-50 border border-blue-200 rounded px-2 py-1 text-xs flex items-center gap-1">
                      {ss.sub_services?.name}
                    </span>
                          ))}
                        </div>
                    )}
                  </Link>
              ))}
            </div>

            {pagination.total > currentLimit && (
              <div className="mt-6 flex flex-col items-center gap-2">
                <div className="text-gray-500 text-sm text-center">
                  Showing {currentOffset + 1} - {Math.min(currentOffset + stores.length, pagination.total)} of {pagination.total} providers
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
            </>
        )}
      </div>
  );
};

export default ServicesPage;
