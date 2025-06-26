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
                <div className="flex justify-center items-center mb-2">
                  <Image src={store.logoUrl} alt={store.name} width={200} height={200} className="object-contain" />
                </div>
              )}
              <h2 className="text-lg font-semibold mb-1">{store.name}</h2>
              <div className="text-sm text-gray-600 mb-2">{store.description}</div>
              <div className="text-xs text-gray-500 mb-1">County: {store.county?.countyName || "-"}</div>
              <div className="text-xs text-gray-500 mb-1">Type: {store.product_categories.name}</div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
