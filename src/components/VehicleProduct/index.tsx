import React from 'react';
import Image from 'next/image';
import VehicleSingleItem from './VehicleSingleItem';
import { Store } from "@/types/store";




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

interface VehicleProductProps {
    store: Store;
    items: Vehicle[];
}

const VehicleProduct: React.FC<VehicleProductProps> = ({ store, items }) => {
    return (
        <div className="container mx-auto  px-4 py-8">
      {/* Store Details Section */}
      <div className="bg-white rounded-lg shadow-md p-2 mb-2">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Store Logo */}
          <div className="w-32 h-32 relative rounded-lg overflow-hidden bg-gray-100">
            {store.logoUrl ? (
              <Image
                src={`${store.logoUrl}`}
                alt={store.name}
                fill
                className="object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Logo
              </div>
            )}
          </div>

          {/* Store Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-dark mb-2">{store.name}</h1>
            {store.description && (
              <p className="text-gray-600 mb-4">{store.description}</p>
            )}
            {/* Store Address, County, Sub County */}
            <div className="mb-2">
              {store.address && (
                <p className="text-gray-700"><span className="font-semibold">Address:</span> {store.address}</p>
              )}
              {store.county && (
                <p className="text-gray-700"><span className="font-semibold">County:</span> {store.county.countyName}</p>
              )}
              {store.sub_county && (
                <p className="text-gray-700"><span className="font-semibold">Sub County:</span> {store.sub_county.subCounty}</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {store.telephone && (
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span className="text-gray-600">{store.telephone}</span>
                </div>
              )}
              {store.email && (
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-gray-600">{store.email}</span>
                </div>
              )}
            </div>
            {/* Social Media Links */}
            {store.social_media_links && store.social_media_links.length > 0 && (
              <div className="flex gap-3 mt-4 justify-center md:justify-start">
                {store.social_media_links.map((link) => {
                  const site = link.social_media_sites;
                  if (!site || !link.url) return null;
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={site.name}
                      className="inline-block hover:opacity-80"
                    >
                      {site.image_url ? (
                        <Image
                          src={site.image_url}
                          alt={site.name}
                          width={28}
                          height={28}
                          className="w-7 h-7 object-contain rounded-full border"
                        />
                      ) : (
                        <span className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded-full text-xs font-bold border">
                          {site.name[0]}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {items.length > 0 ? (
          items.map((item) => (
            <VehicleSingleItem key={item.id} item={item} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No vehicles available in this store.</p>
          </div>
        )}
      </div>
    </div>
        
    );
};

export default VehicleProduct;
