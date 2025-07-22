"use client";
import React, { useState, useEffect } from "react";
import PropertyFilterBar from "@/components/PropertyFilterBar";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Listing } from "@/types/listing";
import { useCallback } from "react";

const ListingsPage = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [listingType, setListingType] = useState<string>("all");
  const [county, setCounty] = useState<number | null>(null);
  const [propertyType, setPropertyType] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [counties, setCounties] = useState<{ id: number; countyName: string }[]>([]);
  const searchParams = useSearchParams();

  useEffect(() => {
    // Fetch counties for dropdown
    const fetchCounties = async () => {
      try {
        const res = await fetch("/api/counties");
        if (res.ok) {
          const data = await res.json();
          setCounties(data || []);
        }
      } catch {}
    };
    fetchCounties();
  }, []);
  // useEffect(() => {
  //   // Fetch property for dropdown
  //   const fetchPropertyTypes = async () => {
  //     try {
  //       const res = await fetch("/api/property-types");
  //       if (res.ok) {
  //         const data = await res.json();
  //         setPropertyType(data || []);
  //       }
  //     } catch {}
  //   };
  //   fetchPropertyTypes();
  // }, []);


  const fetchListings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let apiUrl = "/api/listings";
      const params = new URLSearchParams();
      if (listingType !== "all") params.append("listing_type", listingType);
      if (county) params.append("county_id", String(county));
      if (propertyType !== "all") params.append("property_type", propertyType);
      if (maxPrice) params.append("max_price", maxPrice);
      if (searchQuery) params.append("query", searchQuery);
      if (params.toString()) apiUrl += `?${params.toString()}`;
      console.log("Fetching listings from:", apiUrl);
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error('Failed to fetch property listings');
      const data = await response.json();
      setListings(data.data);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to fetch property listings');
    } finally {
      setLoading(false);
    }
  }, [listingType, county, propertyType, maxPrice, searchQuery]);

  useEffect(() => {
    // Only fetch listings on initial mount
    fetchListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const query = searchParams.get("query");
    const type = searchParams.get("type");
    const countyParam = searchParams.get("county_id");
    const propertyTypeParam = searchParams.get("property_type");
    if (query) setSearchQuery(query);
    if (type && ["rent", "sale", "all"].includes(type)) setListingType(type);
    if (countyParam) setCounty(Number(countyParam));
    if (propertyTypeParam && ["house", "land", "apartment", "commercial", "all"].includes(propertyTypeParam)) setPropertyType(propertyTypeParam);
  }, [searchParams]);

  const filteredListings = listings.filter(listing => {
    const searchLower = searchQuery.toLowerCase();
    return (
      listing.heading.toLowerCase().includes(searchLower) ||
      (listing.properties?.address && listing.properties.address.toLowerCase().includes(searchLower)) ||
      (listing.description && listing.description.toLowerCase().includes(searchLower))
    );
  });

  const handleFilter = () => {
    fetchListings();
    const url = new URL(window.location.href);
    url.searchParams.set("query", searchQuery);
    url.searchParams.set("type", listingType);
    if (county) url.searchParams.set("county_id", String(county));
    else url.searchParams.delete("county_id");
    url.searchParams.set("property_type", propertyType);
    if (maxPrice) url.searchParams.set("max_price", maxPrice);
    else url.searchParams.delete("max_price");
    window.history.pushState({}, "", url);
  };

  const handleTypeChange = (type: string) => {
    setListingType(type);
  };

  const handleCountyChange = (countyId: number | null) => {
    setCounty(countyId);
  };

  const handlePropertyTypeChange = (type: string) => {
    setPropertyType(type);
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
            Error Loading Property Listings
          </h3>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Filter Section */}
      <PropertyFilterBar
        listingType={listingType}
        county={county}
        propertyType={propertyType}
        counties={counties}
        maxPrice={maxPrice}
        searchQuery={searchQuery}
        onListingTypeChange={handleTypeChange}
        onCountyChange={handleCountyChange}
        onPropertyTypeChange={handlePropertyTypeChange}
        onMaxPriceChange={setMaxPrice}
        onSearchQueryChange={setSearchQuery}
        onFilter={handleFilter}
      />

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Found {filteredListings.length} listing{filteredListings.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 gap-2">
        {filteredListings.map((listing) => (
          <Link
            href={`/listings/${listing.id}`}
            key={listing.id}
            className="group"
          >
            <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
              <div className="relative h-48">
                <Image
                  src={listing.properties?.image_urls && listing.properties.image_urls.length > 0 
                    ? `${listing.properties.image_urls[0]}` 
                    : '/images/products/placeholder-property.jpg'}
                  alt={listing.heading || listing.properties?.title || 'Property listing'}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${listing.listing_type === 'rent' ? 'bg-blue-600' : 'bg-green-600'}`}>
                    {listing.listing_type === 'rent' ? 'For Rent' : 'For Sale'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {listing.heading}
                  </h3>
                  {listing.status && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      listing.status === 'available' ? 'bg-green-100 text-green-800' :
                      listing.status === 'unavailable' ? 'bg-gray-100 text-gray-800' :
                      listing.status === 'sold' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-gray-600 mb-2 truncate">
                  {listing.properties?.address}
                </p>
                
                <p className="text-xl font-bold text-orange">
                  {new Intl.NumberFormat('en-KE', {
                    style: 'currency',
                    currency: 'KES',
                    maximumFractionDigits: 0
                  }).format(listing.price)}
                  {listing.listing_type === 'rent' && <span className="text-sm font-normal text-gray-600">/month</span>}
                </p>
                
                <div className="flex gap-3 mt-3 text-sm text-gray-600">
                  {listing.properties?.bedrooms && (
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{listing.properties.bedrooms} bed</span>
                    </div>
                  )}
                  {listing.properties?.bathrooms && (
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{listing.properties.bathrooms} bath</span>
                    </div>
                  )}
                  {listing.properties?.size && (
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{listing.properties.size} m²</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* No Results */}
      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            No property listings found
          </h3>
          <p className="text-gray-600">
            Try adjusting your search criteria or check back later
          </p>
        </div>
      )}
    </div>
  );
};

export default ListingsPage;