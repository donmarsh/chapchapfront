'use client';
import React, { useState } from "react";
import useSWR from "swr";
import { fetcher } from "@/utils/fetcher";
import Image from "next/image";
import { Store } from "@/types/store";
import {useRouter} from "next/navigation";

const ServicesPage = () => {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const router = useRouter();

  const baseUrl = "/api/services";
  const url = query ? `${baseUrl}?query=${encodeURIComponent(query)}` : baseUrl;

  const { data: stores, error, isLoading } = useSWR<Store[]>(url, fetcher);

  const filteredStores = stores ?? [];

  const handleSearch = () => {
    setQuery(search);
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
        ) : filteredStores.length === 0 ? (
            <div>No Services found.</div>
        ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {filteredStores.map((store) => (
                  <a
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
                    <div className="text-xs text-gray-500 mb-1">Sub County: {store.sub_county.subCounty}</div>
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
                  </a>
              ))}
            </div>
        )}
      </div>
  );
};

export default ServicesPage;
