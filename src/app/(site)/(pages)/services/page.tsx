'use client';
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Store } from "@/types/store";
import { Category } from "@/types/category";

const ServicesPage = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [search, setSearch] = useState("");
  const [filteredStores, setFilteredStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/services?query=${encodeURIComponent(search)}`);
      const data = await res.json();
      setFilteredStores(data);
    } catch (e) {
      setFilteredStores([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        setStores(data);
        setFilteredStores(data);
      } catch (e) {
        setStores([]);
        setFilteredStores([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, []);

  return (
    <div className="container mx-auto py-8">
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
      {loading ? (
        <div>Loading...</div>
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
                    <svg className="w-4 h-4 mr-1" fill="#ff9800" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>
                    {store.averageRating.toFixed(1)}
                    <span className="text-gray-500 ml-1">({store.ratingsCount || 0})</span>
                  </span>
                )}
              </h2>
              <div className="text-sm text-gray-600 mb-2">{store.description}</div>
              <div className="text-xs text-gray-500 mb-1">County: {store.county?.countyName || "-"}</div>
              <div className="text-xs text-gray-500 mb-1">Sub County: {store.sub_county.subCounty}</div>
              <div className="text-xs text-gray-500 mb-1">Services Offered:</div>
              {/* Store Services as inline tags */}
              {store.store_services && store.store_services.length > 0 && (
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
