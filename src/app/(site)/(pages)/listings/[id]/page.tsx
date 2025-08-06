"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Listing } from "@/types/listing";

const ListingDetailsPage = () => {
  const params = useParams();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Format currency with KES
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString?: string): string => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-KE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  useEffect(() => {
    const fetchListingDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/listings/${params.id}`);
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Listing not found');
          }
          throw new Error('Failed to fetch listing details');
        }
        
        const data = await response.json();
        console.log("Listing details fetched:", data);
        setListing(data);
      } catch (error) {
        console.error("Error fetching listing details:", error);
        setError(error instanceof Error ? error.message : 'Failed to fetch listing details');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchListingDetails();
    }
  }, [params.id]);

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
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Property Listing</h1>
        <p className="text-gray-600 mb-4">{error}</p>
        <Link href="/listings" className="text-orange hover:text-orange-dark">
          Return to Listings
        </Link>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Property Listing Not Found</h1>
        <p className="text-gray-600 mb-4">The property listing you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/listings" className="text-orange hover:text-orange-dark">
          Return to Listings
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link href="/listings" className="text-orange hover:text-orange-dark">
          ← Back to Listings
        </Link>
      </div>
      
      {/* Status Badge */}
      <div className="mb-4 flex items-center">
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
          listing.listing_type === 'rent' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
        }`}>
          {listing.listing_type === 'rent' ? 'For Rent' : 'For Sale'}
        </span>
        {listing.status && (
          <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
            listing.status === 'available' ? 'bg-green-100 text-green-800' :
            listing.status === 'unavailable' ? 'bg-gray-100 text-gray-800' :
            listing.status === 'sold' ? 'bg-red-100 text-red-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="mb-6">
            <div className="relative h-96 mb-4 rounded-lg overflow-hidden">
              <Image
                src={listing.properties?.image_urls && listing.properties.image_urls.length > 0 && 
                     selectedImage < listing.properties.image_urls.length ? 
                  `${listing.properties.image_urls[selectedImage]}` : 
                  '/images/products/placeholder-property.jpg'}
                alt={listing.heading || listing.properties?.title || 'Property Image'}
                fill
                className="object-cover"
              />
            </div>
            {listing.properties?.image_urls && listing.properties.image_urls.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {listing.properties.image_urls.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-24 rounded-lg overflow-hidden ${
                      selectedImage === index ? "ring-2 ring-orange" : ""
                    }`}
                  >
                    <Image
                      src={`${image}`}
                      alt={`Property Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Property Listing Details */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {listing.heading}
            </h1>
            <h2 className="text-xl text-gray-600 mb-4">
              {listing.properties?.address}
            </h2>
            <p className="text-2xl font-bold text-orange mb-6">
              {formatCurrency(listing.price)}
              {listing.listing_type === 'rent' && <span className="text-base font-normal text-gray-600">/month</span>}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {listing.properties?.property_types && (
                <div>
                  <p className="text-sm text-gray-600">Property Type</p>
                  <p className="font-semibold">{listing.properties.property_types.name}</p>
                </div>
              )}
              {listing.properties?.bedrooms !== undefined && (
                <div>
                  <p className="text-sm text-gray-600">Bedrooms</p>
                  <p className="font-semibold">{listing.properties.bedrooms}</p>
                </div>
              )}
              {listing.properties?.bathrooms !== undefined && (
                <div>
                  <p className="text-sm text-gray-600">Bathrooms</p>
                  <p className="font-semibold">{listing.properties.bathrooms}</p>
                </div>
              )}
              {listing.properties?.size !== undefined && (
                <div>
                  <p className="text-sm text-gray-600">Size</p>
                  <p className="font-semibold">{listing.properties.size} m²</p>
                </div>
              )}
              {listing.available_from && (
                <div>
                  <p className="text-sm text-gray-600">Available From</p>
                  <p className="font-semibold">{formatDate(listing.available_from)}</p>
                </div>
              )}
              {listing.created_at && (
                <div>
                  <p className="text-sm text-gray-600">Listed On</p>
                  <p className="font-semibold">{formatDate(listing.created_at)}</p>
                </div>
              )}
            </div>

            {/* Property Description */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Property Description</h3>
              <div className="prose max-w-none text-gray-700">
                {listing.description || listing.properties?.description || 
                  <p className="text-gray-500 italic">No description provided for this property.</p>
                }
              </div>
            </div>

            {/* Location Information */}
            {(listing.properties?.city || listing.properties?.county.countyName || listing.properties?.sub_county.subCounty) && (
              <div className="mt-8 border-t pt-6">
                <h3 className="text-xl font-semibold mb-4">Location</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {listing.properties.city && (
                    <div>
                      <p className="text-sm text-gray-600">City/Town</p>
                      <p className="font-semibold">{listing.properties.city}</p>
                    </div>
                  )}
                  {listing.properties.county && (
                    <div>
                      <p className="text-sm text-gray-600">County</p>
                      <p className="font-semibold">{listing.properties.county.countyName}</p>
                    </div>
                  )}
                  {listing.properties.sub_county && (
                    <div>
                      <p className="text-sm text-gray-600">Sub County/Area</p>
                      <p className="font-semibold">{listing.properties.sub_county.subCounty}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Contact Owner</h2>
            
            {listing.properties?.stores ? (
              <div>
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-2">{listing.properties.stores.name}</h3>
                  {listing.properties.stores.description && (
                    <p className="text-gray-600 mb-3">{listing.properties.stores.description}</p>
                  )}
                  {listing.properties.stores.address && (
                    <p className="text-gray-600 mb-4">{listing.properties.stores.address}</p>
                  )}

                </div>
                  <div className="flex items-center gap-2 mb-2">
                      <svg
                          className="w-5 h-5 text-yellow"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                      >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span>{listing.storeAverageRating} ({listing.storeRatingsCount})</span>
                  </div>

                <div className="space-y-4">
                  <a
                    href={`tel:${listing.properties.stores.telephone}`}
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
                    {listing.properties.stores.telephone}
                  </a>
                  <a
                    href={`mailto:${listing.properties.stores.email}`}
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
                    {listing.properties.stores.email}
                  </a>

                  <Link
                    href={`/stores/${listing.properties.stores.id}`}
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
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                    View Store
                  </Link>
                </div>

                <div className="mt-6 space-y-4">
                  <button className="w-full bg-orange text-white py-3 rounded-lg hover:bg-orange-dark transition-colors flex items-center justify-center gap-2">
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
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Request Details
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Contact information not available for this property.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailsPage;