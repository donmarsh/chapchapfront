"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SimilarVehicles from '@/components/Vehicle/SimilarVehicles';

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
  color: string;
  engine_capacity: number;
  features: Record<string, boolean>;
  description?: string;
  image_urls: string[];
  body_type: string;
  vehicle_condition: string;
  storeAverageRating: number;
  storeRatingsCount: number;
  stores: {
    id: string;
    name: string;
    location: string;
    telephone: string;
    email: string;
    rating: number;
  };


}

const VehicleDetailsPage = () => {
  const params = useParams();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [similarVehicles, setSimilarVehicles] = useState<Vehicle[]>([]);
  const formatMoney = (value: number, currency: string = 'KES', locale: string = 'en-US'): string => {
    const numberValue = typeof value === 'number' ? value : Number(value);
    return numberValue.toLocaleString(locale, {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
      useGrouping: true, // This enables commas (default is true)
  });
};

  useEffect(() => {
    const fetchVehicleDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/vehicles/${params.id}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch vehicle details');
        }
        
        const data = await response.json();
        setVehicle(data);
      } catch (error) {
        console.error("Error fetching vehicle details:", error);
        setError(error instanceof Error ? error.message : 'Failed to fetch vehicle details');
      } finally {
        setLoading(false);
      }
    };

    fetchVehicleDetails();
  }, [params.id]);

  useEffect(() => {
    if (vehicle) {
      fetchSimilarVehicles(vehicle.make, vehicle.body_type || '', vehicle.id).then(setSimilarVehicles);
    }
  }, [vehicle]);

  const fetchSimilarVehicles = async (make: string, body_type: string, exclude_id: string): Promise<Vehicle[]> => {
    const params = new URLSearchParams({ make, body_type });
    const res = await fetch(`/api/vehicles?${params.toString()}`);
    if (!res.ok) return [];
    const all = await res.json();
    return Array.isArray(all) ? all.filter((v) => v.id !== exclude_id) : [];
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
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Vehicle</h1>
        <p className="text-gray-600 mb-4">{error}</p>
        <Link href="/vehicles" className="text-orange hover:text-orange-dark">
          Return to Vehicles
        </Link>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Vehicle Not Found</h1>
        <p className="text-gray-600 mb-4">The vehicle you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/vehicles" className="text-orange hover:text-orange-dark">
          Return to Vehicles
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link href="/vehicles" className="text-orange hover:text-orange-dark">
          ← Back to Vehicles
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="mb-6">
            <div className="relative h-96 mb-4 rounded-lg overflow-hidden">
              <Image
                src={vehicle.image_urls && vehicle.image_urls.length > 0 && selectedImage < vehicle.image_urls.length ? 
                  `${vehicle.image_urls[selectedImage]}` : 
                  '/placeholder-vehicle.jpg'}
                alt={`${vehicle.make} ${vehicle.model}`}
                fill
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {vehicle.image_urls && vehicle.image_urls.length > 0 ? vehicle.image_urls.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-24 rounded-lg overflow-hidden ${
                    selectedImage === index ? "ring-2 ring-orange" : ""
                  }`}
                >
                  <Image
                    src={`${image}`}
                    alt={`${vehicle.make} ${vehicle.model} - Image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              )) : null}
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {vehicle.make} {vehicle.model}
            </h1>
            <p className="text-2xl font-bold text-orange mb-6">
              {(formatMoney(vehicle.price, vehicle.currency))}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Registration Year</p>
                <p className="font-semibold">{vehicle.registration_year}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Mileage</p>
                <p className="font-semibold">{vehicle.mileage.toLocaleString()} km</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Fuel Type</p>
                <p className="font-semibold">{vehicle.fuel_type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Transmission</p>
                <p className="font-semibold">{vehicle.transmission}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Color</p>
                <p className="font-semibold">{vehicle.color}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Engine Capacity</p>
                <p className="font-semibold">{vehicle.engine_capacity} CC</p>
              </div>
            </div>

            {/* Vehicle Description Section */}
            {vehicle.description && vehicle.description.trim() !== '' && (
              <div className="mt-6 border-t pt-4">
                <h2 className="text-xl font-bold text-gray-800 mb-3">Description</h2>
                <p className="text-gray-700 whitespace-pre-line">{vehicle.description}</p>
              </div>
            )}

            {/* Vehicle Features Section */}
            {vehicle.features && (
              <div className="mt-6 border-t pt-4">
                <h2 className="text-xl font-bold text-gray-800 mb-3">Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(vehicle.features)
                    .filter(([_, value]) => value === true)
                    .map(([key, _]) => (
                      <div key={key} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">
                          {key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </span>
                      </div>
                    ))}
                </div>
                {Object.entries(vehicle.features).filter(([_, value]) => value === true).length === 0 && (
                  <p className="text-gray-500 italic">No additional features listed for this vehicle.</p>
                )}
              </div>
            )}
            
          </div>
        </div>

        {/* Store Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Contact Seller</h2>
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">{vehicle.stores.name}</h3>
              <div className="flex items-center gap-2 mb-2">  
                <svg
                  className="w-5 h-5 text-yellow"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>{vehicle.stores.rating}{vehicle.storeAverageRating} ({vehicle.storeRatingsCount})</span>
              </div>
              <p className="text-gray-600 mb-4">{vehicle.stores.location}</p>
            </div>

            <div className="space-y-4">
              <a
                href={`tel:${vehicle.stores.telephone}`}
                className="flex items-center gap-2 text-gray-600 hover:text-orange"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {vehicle.stores.telephone}
              </a>
              <a
                href={`mailto:${vehicle.stores.email}`}
                className="flex items-center gap-2 text-gray-600 hover:text-orange"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {vehicle.stores.email}
              </a>
            </div>

            <button className="w-full mt-6 bg-orange text-white py-3 rounded-lg hover:bg-orange-dark transition-colors">
              Contact Seller
            </button>
          </div>
        </div>
      </div>
      {/* Similar Vehicles Section */}
      <SimilarVehicles vehicles={similarVehicles} />
    </div>
  );
};

export default VehicleDetailsPage;
