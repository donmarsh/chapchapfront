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

  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/stores");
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

  useEffect(() => {
    const q = search.toLowerCase();
    setFilteredStores(
      stores.filter((store) =>
        store.name.toLowerCase().includes(q) ||
        (store.description && store.description.toLowerCase().includes(q)) ||
        (store.county?.name && store.county.name.toLowerCase().includes(q))
      )
    );
  }, [search, stores]);

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Stores & Services</h1>
      <div className="mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by store name, description, or county..."
          className="w-full max-w-md"
        />
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : filteredStores.length === 0 ? (
        <div>No stores found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <div key={store.id} className="p-4 border rounded shadow">
              {store.logoUrl && (
                <Image src={store.logoUrl} alt={store.name} width={64} height={64} className="h-16 mb-2 object-contain" />
              )}
              <h2 className="text-lg font-semibold mb-1">{store.name}</h2>
              <div className="text-sm text-gray-600 mb-2">{store.description}</div>
              <div className="text-xs text-gray-500 mb-1">County: {store.county?.name || "-"}</div>
              <div className="text-xs text-gray-500 mb-1">Type: {store.category_id}</div>
              {/* TODO: Show services for each store if available */}
              {/* <div>Services: ...</div> */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
