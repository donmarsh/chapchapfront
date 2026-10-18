import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/utils/image-utils";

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
  stores: {
    id: string;
    name: string;
    location: string;
    telephone: string;
    email: string;
    rating: number;
  };
  vehicle_type?: string;
}

interface SimilarVehiclesProps {
  vehicles: Vehicle[];
}

const SimilarVehicles = ({ vehicles }: SimilarVehiclesProps) => {
  if (!vehicles.length) return null;
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Similar Vehicles</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="border border-orange rounded overflow-hidden">
            <div className="relative w-full h-40"> 
                <Link href={`/vehicles/${vehicle.id}`} className="absolute inset-0 z-10" />
                <Image
                    src={getImageUrl(vehicle.image_urls[0])}
                    alt={vehicle.make + ' ' + vehicle.model}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1">{vehicle.make} {vehicle.model}</h3>
              <p className="text-gray-600 text-sm mb-2">{vehicle.registration_year} • {vehicle.mileage} km</p>
              <p className="text-orange font-bold mb-2">{vehicle.currency} {vehicle.price.toLocaleString()}</p>
              <a href={`/vehicles/${vehicle.id}`} className="text-blue-600 hover:underline text-sm">View Details</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarVehicles;
