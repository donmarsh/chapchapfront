"use client";
import React, { useState, useEffect } from "react";
import useSWR from "swr";
import { Product } from "@/types/product";
import Link from "next/link";
import Image from "next/image";
import ProductView from "@/components/Product";
import {router} from "next/client";
import {useRouter} from "next/navigation";

interface Vehicle {
  id: string;
  make: string;
  model: string;
  registration_year: number;
  price: number;
  currency: string;
  mileage: number;
  fuel_type: string;
  transmission: string;
  image_urls: string[];
}

const fetcher = (url: string) =>
    fetch(url).then((res) => {
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    });

const VehiclesPage = () => {
  // Spare parts pagination state
  const [sparePartOffset, setSparePartOffset] = useState(0);
  const [sparePartLimit, setSparePartLimit] = useState(20);
  const router = useRouter();
  const [tab, setTab] = useState<"vehicles" | "spareparts">(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("tab") === "spareparts" ? "spareparts" : "vehicles";
    }
    return "vehicles";
  });

  const [vehicleQueryInput, setVehicleQueryInput] = useState("");
  const [vehicleYearInput, setVehicleYearInput] = useState("");
  const [vehicleConditionInput, setVehicleConditionInput] = useState("");

  const [vehicleQuery, setVehicleQuery] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [vehicleCondition, setVehicleCondition] = useState("");

  const [sparePartQuery, setSparePartQuery] = useState("");
  const [initialized, setInitialized] = useState(false);

  const vehicleParams = new URLSearchParams();
  if (vehicleQuery) vehicleParams.set("query", vehicleQuery);
  if (vehicleYear) vehicleParams.set("year", vehicleYear);
  if (vehicleCondition) vehicleParams.set("vehicle_condition", vehicleCondition);

  // Vehicles pagination state (init from URL if present)
  const [vehicleOffset, setVehicleOffset] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      const v = parseInt(p.get('offset') || '0', 10);
      return Number.isNaN(v) ? 0 : v;
    }
    return 0;
  });
  const [vehicleLimit, setVehicleLimit] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      const v = parseInt(p.get('limit') || '20', 10);
      return Number.isNaN(v) ? 20 : v;
    }
    return 20;
  });
  vehicleParams.set("offset", String(vehicleOffset));
  vehicleParams.set("limit", String(vehicleLimit));

  const vehicleURL =
    tab === "vehicles" && initialized
      ? `/api/vehicles${vehicleParams.toString() ? `?${vehicleParams}` : ""}`
      : null;

  const {
    data: vehiclesResponse,
    error: vehicleError,
    isLoading: vehicleLoading,
  } = useSWR(vehicleURL, fetcher);

  // Ensure vehicles has the correct typed shape from the API response
  const vehicles = (vehiclesResponse?.data || []) as Vehicle[];
  const vehiclesPagination = vehiclesResponse?.pagination || { total: 0, limit: vehicleLimit, offset: vehicleOffset, hasMore: false };
  const vehiclesTotal = vehiclesPagination.total;
  const hasPrevVehicles = vehiclesPagination.offset > 0;
  const hasNextVehicles = vehiclesPagination.hasMore;
  const handlePrevVehicles = () => {
    if (!hasPrevVehicles) return;
    const newOffset = Math.max(0, vehiclesPagination.offset - vehiclesPagination.limit);
    setVehicleOffset(newOffset);
    // update URL
    const params = new URLSearchParams(window.location.search);
    if (vehicleQuery) params.set('query', vehicleQuery);
    if (vehicleYear) params.set('year', vehicleYear);
    if (vehicleCondition) params.set('vehicle_condition', vehicleCondition);
    params.set('offset', String(newOffset));
    params.set('limit', String(vehiclesPagination.limit));
    router.replace(`?${params.toString()}`);
  };
  const handleNextVehicles = () => {
    if (!hasNextVehicles) return;
    const newOffset = vehiclesPagination.offset + vehiclesPagination.limit;
    setVehicleOffset(newOffset);
    // update URL
    const params = new URLSearchParams(window.location.search);
    if (vehicleQuery) params.set('query', vehicleQuery);
    if (vehicleYear) params.set('year', vehicleYear);
    if (vehicleCondition) params.set('vehicle_condition', vehicleCondition);
    params.set('offset', String(newOffset));
    params.set('limit', String(vehiclesPagination.limit));
    router.replace(`?${params.toString()}`);
  };

  const sparePartURL =
      tab === "spareparts"
          ? `/api/products?category=spare%20parts${
              sparePartQuery ? `&query=${encodeURIComponent(sparePartQuery)}` : ""
            }&offset=${sparePartOffset}&limit=${sparePartLimit}`
          : null;

  const {
    data: sparePartsResponse,
    error: sparePartsError,
    isLoading: sparePartsLoading,
  } = useSWR(sparePartURL, fetcher);

  const spareParts = sparePartsResponse?.data || [];
  const sparePartsPagination = sparePartsResponse?.pagination || { total: 0, limit: sparePartLimit, offset: sparePartOffset, hasMore: false };
  const sparePartsTotal = sparePartsPagination.total;
  const hasPrevSpare = sparePartsPagination.offset > 0;
  const hasNextSpare = sparePartsPagination.hasMore;
  const handlePrevSpare = () => {
    if (hasPrevSpare) setSparePartOffset(Math.max(0, sparePartsPagination.offset - sparePartsPagination.limit));
  };
  const handleNextSpare = () => {
    if (hasNextSpare) setSparePartOffset(sparePartsPagination.offset + sparePartsPagination.limit);
  };

  useEffect(() => {
    // Update URL when tab changes
    if (typeof window !== "undefined") {
      let newUrl = window.location.pathname;
      if (tab === "spareparts") {
        newUrl += "?tab=spareparts";
      }
      window.history.replaceState(null, "", newUrl);
    }

    if (tab !== "vehicles" || initialized) return;

    const params = new URLSearchParams(window.location.search);
    const q = params.get("query") || "";
    const y = params.get("year") || "";
    const c = params.get("vehicle_condition") || "";
    setVehicleQuery(q);
    setVehicleYear(y);
    setVehicleCondition(c);
    setVehicleQueryInput(q);
    setVehicleYearInput(y);
    setVehicleConditionInput(c);
    setInitialized(true);
  }, [tab, initialized]);

  const handleVehicleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (vehicleQueryInput) params.set("query", vehicleQueryInput);
    if (vehicleYearInput) params.set("year", vehicleYearInput);
    if (vehicleConditionInput) params.set("vehicle_condition", vehicleConditionInput);
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState(null, "", newUrl);
    setVehicleQuery(vehicleQueryInput);
    setVehicleYear(vehicleYearInput);
    setVehicleCondition(vehicleConditionInput);
  };

  const handleSparePartSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("tab", "spareparts");
    if (sparePartQuery) params.set("query", sparePartQuery);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", newUrl);
  };

  const loading = tab === "vehicles" ? vehicleLoading : sparePartsLoading;
  const error = tab === "vehicles" ? vehicleError?.message : sparePartsError?.message;

  const allYears = Array.from(new Set(vehicles.map((v) => Number(v.registration_year)).filter((n) => !Number.isNaN(n))))
    .sort((a, b) => b - a);

  if (loading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange"></div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-red-600 mb-2">
              Error Loading {tab === "vehicles" ? "Vehicles" : "Spare Parts"}
            </h3>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
    );
  }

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
        {/* Tabs */}
        <div className="flex gap-4 mb-8 justify-center">
          <button
              className={`px-6 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${
                  tab === "vehicles"
                      ? "border-orange text-orange bg-orange/10"
                      : "border-transparent text-gray-600 bg-transparent"
              }`}
              onClick={() => setTab("vehicles")}
              type="button"
          >
            Vehicles
          </button>
          <button
              className={`px-6 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${
                  tab === "spareparts"
                      ? "border-orange text-orange bg-orange/10"
                      : "border-transparent text-gray-600 bg-transparent"
              }`}
              onClick={() => setTab("spareparts")}
              type="button"
          >
            Spare Parts
          </button>
        </div>

        {/* Vehicles Tab */}
        {tab === "vehicles" && (
            <>
              {/* Filter Section */}
              <div className="mb-8">
                <form onSubmit={handleVehicleSearch} className="max-w-2xl mx-auto">
                  <div className="flex flex-wrap gap-4">
                    <input
                        type="text"
                        value={vehicleQueryInput}
                        onChange={(e) => setVehicleQueryInput(e.target.value)}
                        placeholder="Search by make or model..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange w-full sm:w-auto"
                    />
                    <select
                        value={vehicleYearInput}
                        onChange={(e) => setVehicleYearInput(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange w-full sm:w-auto"
                    >
                      <option value="">All Years</option>
                      {allYears.map((year) => (
                          <option key={String(year)} value={String(year)}>
                            {year}
                          </option>
                      ))}
                    </select>
                    <select
                        value={vehicleConditionInput}
                        onChange={(e) => setVehicleConditionInput(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange w-full sm:w-auto"
                    >
                      <option value="">All Conditions</option>
                      <option value="New">New</option>
                      <option value="Foreign_used">Foreign Used</option>
                      <option value="Locally_used">Locally Used</option>
                    </select>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-orange text-white rounded-lg hover:bg-orange-dark transition-colors"
                    >
                      Filter
                    </button>
                  </div>
                </form>
              </div>

              {/* Results Count */}
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing {vehiclesPagination.offset + 1} - {Math.min(vehiclesPagination.offset + vehicles.length, vehiclesTotal)} of {vehiclesTotal} vehicles
                </p>
              </div>

              {/* Vehicles Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2">
                {vehicles.map((vehicle) => (
                    <Link href={`/vehicles/${vehicle.id}`} key={vehicle.id} className="group">
                      <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                        <div className="relative h-48">
                          <Image
                              src={
                                vehicle.image_urls && vehicle.image_urls.length > 0
                                    ? `${vehicle.image_urls[0]}`
                                    : "/placeholder-vehicle.jpg"
                              }
                              alt={`${vehicle.make} ${vehicle.model}`}
                              fill
                              className="object-cover"
                          />
                        </div>
                        <div className="p-1">
                          <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            {vehicle.make} {vehicle.model}
                          </h3>
                          <div className="space-y-2">
                            <p className="text-xl font-bold text-orange">
                              {vehicle.currency} {vehicle.price.toLocaleString()}
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-1 sm:grid-cols-1 gap-2 text-sm text-gray-600">
                              <p>Registration: {vehicle.registration_year}</p>
                              <p>Mileage: {vehicle.mileage.toLocaleString()} km</p>
                              <p>Fuel: {vehicle.fuel_type}</p>
                              <p>Transmission: {vehicle.transmission}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                ))}
              </div>

              {/* Pagination Controls for Vehicles */}
              {vehiclesTotal > vehiclesPagination.limit && (
                <div className="mt-6 flex flex-col items-center gap-2">
                  <div className="text-gray-500 text-sm text-center">
                    Showing {vehiclesPagination.offset + 1} - {Math.min(vehiclesPagination.offset + vehicles.length, vehiclesTotal)} of {vehiclesTotal} vehicles
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handlePrevVehicles}
                      disabled={!hasPrevVehicles}
                      className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={handleNextVehicles}
                      disabled={!hasNextVehicles}
                      className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {/* No Results */}
              {vehicles.length === 0 && (
                  <div className="text-center py-12">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">No vehicles found</h3>
                    <p className="text-gray-600">Try adjusting your search criteria</p>
                  </div>
              )}
            </>
        )}

        {/* Spare Parts Tab */}
        {tab === "spareparts" && (
            <>
              {/* Filter Section */}
              <div className="mb-8">
                <form onSubmit={handleSparePartSearch} className="max-w-2xl mx-auto">
                  <div className="flex gap-4">
                    <input
                        type="text"
                        value={sparePartQuery}
                        onChange={(e) => setSparePartQuery(e.target.value)}
                        placeholder="Search spare parts..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                    />
                    <button
                        type="submit"
                        className="px-6 py-2 bg-orange text-white rounded-lg hover:bg-orange-dark transition-colors"
                    >
                      Search
                    </button>
                  </div>
                </form>
              </div>

              {/* Results Count */}
              <div className="mb-6">
                <p className="text-gray-600">
                  Found {spareParts.length} spare part{spareParts.length !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {spareParts.length > 0 ? (
                    spareParts.map((product) => <ProductView key={product.id} item={product} />)
                ) : (
                    <div className="col-span-full text-center py-12">
                      <p className="text-gray-500 text-lg">No Spare Parts found.</p>
                    </div>
                )}
              </div>

              {/* Pagination Controls for Spare Parts */}
              <div className="mt-6 flex flex-col items-center gap-2">
                <div className="text-gray-500 text-sm text-center">
                  Showing {sparePartsPagination.offset + 1} - {Math.min(sparePartsPagination.offset + spareParts.length, sparePartsTotal)} of {sparePartsTotal} spare parts
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrevSpare}
                    disabled={!hasPrevSpare}
                    className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    onClick={handleNextSpare}
                    disabled={!hasNextSpare}
                    className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>

              {/* No Results */}
              {spareParts.length === 0 && (
                  <div className="text-center py-12">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">No spare parts found</h3>
                    <p className="text-gray-600">Try adjusting your search criteria</p>
                  </div>
              )}
            </>
        )}
      </div>
  );
};

export default VehiclesPage;
