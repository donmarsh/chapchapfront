import React from 'react';
import Image from 'next/image';
import SingleItem from './SingleItem';
import { Store } from "@/types/store";

interface Listing {
    id: string;
    heading: string;
    description?: string;
    property_id: number;
    listing_type: 'rent' | 'sale';
    price: number;
    status?: 'available' | 'unavailable' | 'sold' | 'rented';
    available_from?: string;
    properties?: {
        title: string;
        address: string;
        bedrooms?: number;
        bathrooms?: number;
        size?: number;
        image_urls?: string[];
        property_types?: {
            name: string;
        };
    };
}

interface ListingProductProps {
    store: Store;
    items: Listing[];
}

const ListingProduct: React.FC<ListingProductProps> = ({ store, items }) => {
    return (
        <div className="container mx-auto px-4 py-8">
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
                        {/* Store Address, County, Sub County */}
                        <div className="mb-2">
                          {store.county && (
                            <p className="text-gray-700"><span className="font-semibold">County:</span> {store.county.countyName}</p>
                          )}
                          {store.sub_county && (
                            <p className="text-gray-700"><span className="font-semibold">Sub County:</span> {store.sub_county.subCounty}</p>
                          )}
                        </div>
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
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                    </svg>
                                    <span className="text-gray-600">{store.address}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Property Listings Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                {items.length > 0 ? (
                    items.map((item) => (
                        <SingleItem key={item.id} item={item} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <p className="text-gray-500 text-lg">No property listings available in this store.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListingProduct;