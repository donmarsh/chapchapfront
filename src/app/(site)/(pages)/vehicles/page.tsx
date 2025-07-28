"use client";
import React, { useState, useEffect } from "react";
import { Product } from "@/types/product";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ProductView from "@/components/Product";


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



const VehiclesPage = () => {
  const [tab, setTab] = useState<'vehicles' | 'spareparts'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('tab') === 'spareparts' ? 'spareparts' : 'vehicles';
    }
    return 'vehicles';
  });
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [spareParts, setSpareParts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Form state for filter inputs
  const [vehicleQueryInput, setVehicleQueryInput] = useState("");
  const [vehicleYearInput, setVehicleYearInput] = useState("");
  const [vehicleConditionInput, setVehicleConditionInput] = useState("");
  // Actual filter state (used for API call)
  const [vehicleQuery, setVehicleQuery] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [vehicleCondition, setVehicleCondition] = useState("");
  const [initialized, setInitialized] = useState(false);
  const [sparePartQuery, setSparePartQuery] = useState("");
  const searchParams = useSearchParams();

  // Sync vehicle filters with URL query params
  useEffect(() => {
    // Update URL when tab changes
    if (typeof window !== 'undefined') {
      let newUrl = window.location.pathname;
      if (tab === 'spareparts') {
        newUrl += '?tab=spareparts';
      }
      window.history.replaceState(null, '', newUrl);
    }
    if (tab !== 'vehicles') return;
    // On mount or tab switch, initialize state from URL
    if (!initialized) {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('query') || "";
      const y = params.get('year') || "";
      const c = params.get('vehicle_condition') || "";
      setVehicleQuery(q);
      setVehicleYear(y);
      setVehicleCondition(c);
      setVehicleQueryInput(q);
      setVehicleYearInput(y);
      setVehicleConditionInput(c);
      setInitialized(true);
      // Fetch vehicles with these params
      const fetchVehicles = async () => {
        setLoading(true);
        setError(null);
        try {
          const url = `/api/vehicles${window.location.search ? window.location.search : ''}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Failed to fetch vehicles");
          setVehicles(await res.json());
        } catch (err) {
          setError(err instanceof Error ? err.message : "Failed to fetch vehicles");
        } finally {
          setLoading(false);
        }
      };
      fetchVehicles();
    }
  }, [tab, initialized]);

  // Fetch vehicles only when filter state changes (not input)
  useEffect(() => {
    if (!initialized || tab !== 'vehicles') return;
    const fetchVehicles = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (vehicleQuery) params.append('query', vehicleQuery);
        if (vehicleYear) params.append('year', vehicleYear);
        if (vehicleCondition) params.append('vehicle_condition', vehicleCondition);
        const url = `/api/vehicles${params.toString() ? `?${params.toString()}` : ''}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch vehicles");
        setVehicles(await res.json());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch vehicles");
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicleQuery, vehicleYear, vehicleCondition]);

  // Fetch spare parts on tab switch
  useEffect(() => {
    if (tab !== 'spareparts') return;
    const fetchSpareParts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/products?category=spare%20parts");
        if (!res.ok) throw new Error("Failed to fetch spare parts");
        setSpareParts(await res.json());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch spare parts");
      } finally {
        setLoading(false);
      }
    };
    fetchSpareParts();
  }, [tab]);


  // Vehicle years for dropdown (from all vehicles, for filter options)
  const allYears = Array.from(new Set(vehicles.map(v => v.registration_year))).sort((a, b) => b - a);




  // Handlers
  const handleVehicleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Update URL with query params
    const params = new URLSearchParams();
    if (vehicleQueryInput) params.append('query', vehicleQueryInput);
    if (vehicleYearInput) params.append('year', vehicleYearInput);
    if (vehicleConditionInput) params.append('vehicle_condition', vehicleConditionInput);
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState(null, '', newUrl);
    setVehicleQuery(vehicleQueryInput);
    setVehicleYear(vehicleYearInput);
    setVehicleCondition(vehicleConditionInput);
  };
  const handleSparePartSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    // Update URL with tab and query param
    const params = new URLSearchParams();
    params.set('tab', 'spareparts');
    if (sparePartQuery) params.set('query', sparePartQuery);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', newUrl);
    setLoading(true);
    setError(null);
    try {
      const url = `/api/products?category=spare%20parts${sparePartQuery ? `&query=${encodeURIComponent(sparePartQuery)}` : ''}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch spare parts');
      setSpareParts(await res.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch spare parts');
    } finally {
      setLoading(false);
    }
  };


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
            Error Loading {tab === 'vehicles' ? 'Vehicles' : 'Spare Parts'}
          </h3>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }


  return (
    <div className="container mx-auto px-4 py-8">
      {/* Tabs */}
      <div className="flex gap-4 mb-8 justify-center">
        <button
          className={`px-6 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${tab === 'vehicles' ? 'border-orange text-orange bg-orange/10' : 'border-transparent text-gray-600 bg-transparent'}`}
          onClick={() => setTab('vehicles')}
          type="button"
        >
          Vehicles
        </button>
        <button
          className={`px-6 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${tab === 'spareparts' ? 'border-orange text-orange bg-orange/10' : 'border-transparent text-gray-600 bg-transparent'}`}
          onClick={() => setTab('spareparts')}
          type="button"
        >
          Spare Parts
        </button>
      </div>

      {/* Vehicles Tab */}
      {tab === 'vehicles' && (
        <>
          {/* Filter Section */}
          <div className="mb-8">
            <form onSubmit={handleVehicleSearch} className="max-w-2xl mx-auto">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={vehicleQueryInput}
                  onChange={e => setVehicleQueryInput(e.target.value)}
                  placeholder="Search by make or model..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                />
                <select
                  value={vehicleYearInput}
                  onChange={e => setVehicleYearInput(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                >
                  <option value="">All Years</option>
                  {allYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                <select
                  value={vehicleConditionInput}
                  onChange={e => setVehicleConditionInput(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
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
              Found {vehicles.length} vehicle{vehicles.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Vehicles Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2">
            {vehicles.map((vehicle) => (
              <Link
                href={`/vehicles/${vehicle.id}`}
                key={vehicle.id}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                  <div className="relative h-48">
                    <Image
                      src={vehicle.image_urls && vehicle.image_urls.length > 0 ? `${vehicle.image_urls[0]}` : '/placeholder-vehicle.jpg'}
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

          {/* No Results */}
          {vehicles.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No vehicles found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search criteria
              </p>
            </div>
          )}
        </>
      )}

      {/* Spare Parts Tab */}
      {tab === 'spareparts' && (
        <>
          {/* Filter Section */}
          <div className="mb-8">
            <form onSubmit={handleSparePartSearch} className="max-w-2xl mx-auto">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={sparePartQuery}
                  onChange={e => setSparePartQuery(e.target.value)}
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
      <div className="grid grid-cols-6 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 gap-4">
        {spareParts.length > 0 ? (
          spareParts.map((product) => (
            <ProductView key={product.id} item={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No Spare Parts found.</p>
          </div>
        )}
      </div>
      {/* No Results */}
      {spareParts.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            No spare parts found
          </h3>
          <p className="text-gray-600">
            Try adjusting your search criteria
          </p>
        </div>
      )}
        </>
      )}
    </div>
  );
};

export default VehiclesPage;
