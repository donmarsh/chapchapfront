"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Store } from "@/types/store";
import ServiceSingleItem from "./ServiceSingleItem";
import RatingForm from "@/components/RatingForm"; // Import the RatingForm component

interface StoreProductsProps {
  store: Store;
}

const ServiceProducts = ({ store }: StoreProductsProps) => {
  const [showRatingModal, setShowRatingModal] = useState(false);

  return (
    <div className="container mx-auto pt-2 px-4 py-8">
      {/* Store Banner Section */}
      {store.banner_url && (
        <div className="relative w-full h-48 md:h-64 mb-8 rounded-lg overflow-hidden shadow-md">
          <Image
            src={store.banner_url}
            alt={`${store.name} banner`}
            fill
            className="object-fill"
            priority
          />
        </div>
      )}

      {/* Store Details Section */}
      <div className="bg-white rounded-lg shadow-md p-2 mb-8">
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
             {typeof store.averageRating === 'number' && (
                  <span className="flex items-center text-yellow-500 text-base mb-2">
                    <svg className="w-4 h-4 mr-1" fill="#ff9800" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>
                    {store.averageRating.toFixed(1)}
                    <span className="text-gray-500 ml-1">({store.ratingsCount || 0})</span>
                  </span>
                )}
            {store.description && (
              <p className="text-gray-600 mb-4 mt-1">{store.description}</p>
            )}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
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
              {store.county && (
                <div className="flex items-center gap-2">
                  
                  <span className="text-gray-600">County: {store.county.countyName}</span>
                </div>
              )}
              {store.sub_county && (
                <div className="flex items-center gap-2">
                
                  <span className="text-gray-600">Sub-County: {store.sub_county.subCounty}</span>
                </div>
              )}
              
              {/* Rate Button and Modal */}
              <div className="mx-auto max-w-lg flex flex-col items-center">
                <button
                  className="bg-orange text-white px-6 py-2 rounded hover:bg-blue-700 shadow"
                  onClick={() => setShowRatingModal(true)}
                >
                  Rate this Store
                </button>
                {showRatingModal && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
                      <button
                        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
                        onClick={() => setShowRatingModal(false)}
                        aria-label="Close"
                      >
                        &times;
                      </button>
                      <h2 className="text-lg font-semibold mb-4">Rate this Store</h2>
                      <RatingForm storeId={store.id} onSuccess={() => { setShowRatingModal(false); window.location.reload(); }} />
                    </div>
                  </div>
                )}
              </div>
              
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {store.store_services.length > 0 ? (
            <ServiceSingleItem key={store.id} item={store} />
          )
         : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">
              No Services listed for this provider.
            </p>
          </div>
        )}
      </div>

      
    </div>
  );
};

export default ServiceProducts;
