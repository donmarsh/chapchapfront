"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Store } from "@/types/store";
import ServiceProducts from "@/components/ServiceProduct";

const StoreDetailsPage = () => {
  const params = useParams();
  const id = params?.id;
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchStore = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/services/${id}`);
        if (!res.ok) throw new Error("Failed to fetch store");
        const data = await res.json();
        setStore(data);
      } catch (e: any) {
        setError(e.message || "Error fetching store");
        setStore(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStore();
  }, [id]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!store) return <div className="p-8">Store not found.</div>;

  return (
    <div className="container  w-full mx-auto py-8">
      <button
        className="mb-6 px-4 py-2 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200 text-sm text-gray-700 transition"
        onClick={() => window.history.back()}
      >
        &larr; Back
      </button>
      <ServiceProducts store={store} />
    </div>
  );
};

export default StoreDetailsPage;
