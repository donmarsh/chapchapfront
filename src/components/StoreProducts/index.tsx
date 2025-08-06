"use client";
import React from "react";
import Image from "next/image";
import { Store } from "@/types/store";
import { Product } from "@/types/product";
import ProductSingleItem from "./ProductSingleItem";
interface StoreProductsProps {
  store: Store;
  products: Product[];
}

const StoreProducts = ({ store, products }: StoreProductsProps) => {
  return (
    <div className="container mx-auto px-4 ">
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
      <div className="bg-white rounded-lg shadow-md p-2 mb-2">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Store Logo */}
          <div className="w-32 h-32 relative rounded-full border border-orange overflow-hidden bg-gray-100">
            {store.is_verified && (
              <span className="absolute top-2 right-2 z-10 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                Verified
              </span>
            )}
            {store.logoUrl ? (
              <Image
                src={`${store.logoUrl}`}
                alt={store.name}
                fill
                className="object-contain rounded-full"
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
              {store.address && (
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
                      d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                    />
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                  <span className="text-gray-600">{store.address}</span>
                </div>
              )}
              {store.county && (
                <div className="flex items-center gap-2">
                  
                  <span className="text-gray-600">County:{store.county.countyName}</span>
                </div>
              )}
              {store.sub_county && (
                <div className="flex items-center gap-2">
                
                  <span className="text-gray-600">Sub County:{store.sub_county.subCounty}</span>
                </div>
              )}
            </div>
              <div className="flex flex-row">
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
                  <div className="flex items-center gap-2 mt-4 ml-4">
                      <svg
                          className="w-5 h-5 text-yellow"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                      >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span>{store.averageRating} ({store.ratingsCount})</span>
                  </div>
              </div>


          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductSingleItem key={product.id} item={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">
              No products available in this store.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreProducts;
