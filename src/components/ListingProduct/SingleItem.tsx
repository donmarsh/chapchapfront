import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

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

interface ListingSingleItemProps {
    item: Listing;
}

const SingleItem: React.FC<ListingSingleItemProps> = ({ item }) => {
    // Get first image or use placeholder
    const imageUrl = item.properties?.image_urls && 
                    Array.isArray(item.properties.image_urls) && 
                    item.properties.image_urls.length > 0 ? 
                    item.properties.image_urls[0] : null;

    // Format price with currency
    const formattedPrice = new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        maximumFractionDigits: 0
    }).format(item.price);

    return (
        <Link
            href={`/listings/${item.id}`}
            className="group"
        >
            <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="relative h-48">
                    <Image
                        src={imageUrl || '/images/products/placeholder-property.jpg'}
                        alt={item.heading || item.properties?.title || 'Property listing'}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                        <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${item.listing_type === 'rent' ? 'bg-blue-600' : 'bg-green-600'}`}>
                            {item.listing_type === 'rent' ? 'For Rent' : 'For Sale'}
                        </span>
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-800 truncate">
                            {item.heading || item.properties?.title}
                        </h3>
                        {item.status && (
                            <span className={`text-xs px-2 py-1 rounded-full ${
                                item.status === 'available' ? 'bg-green-100 text-green-800' :
                                item.status === 'unavailable' ? 'bg-gray-100 text-gray-800' :
                                item.status === 'sold' ? 'bg-red-100 text-red-800' :
                                'bg-blue-100 text-blue-800'
                            }`}>
                                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                            </span>
                        )}
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2 truncate">
                        {item.properties?.address}
                    </p>
                    
                    <p className="text-xl font-bold text-orange">
                        {formattedPrice}
                        {item.listing_type === 'rent' && <span className="text-sm font-normal text-gray-600">/month</span>}
                    </p>
                    
                    <div className="flex gap-3 mt-3 text-sm text-gray-600">
                        {item.properties?.bedrooms && (
                            <div className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{item.properties.bedrooms} bed</span>
                            </div>
                        )}
                        {item.properties?.bathrooms && (
                            <div className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{item.properties.bathrooms} bath</span>
                            </div>
                        )}
                        {item.properties?.size && (
                            <div className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{item.properties.size} m²</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default SingleItem;