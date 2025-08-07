"use client";
import React, { useState, useEffect, useMemo } from "react";
import useSWR from "swr";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PropertyFilterBar from "@/components/PropertyFilterBar";
import { Listing } from "@/types/listing";
import { fetcher} from "@/utils/fetcher";


const ListingsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [listingType, setListingType] = useState("all");
  const [county, setCounty] = useState<number | null>(null);
  const [propertyType, setPropertyType] = useState("all");
  const [maxPrice, setMaxPrice] = useState("");
  // Add pending filter states
  const [pendingSearchQuery, setPendingSearchQuery] = useState("");
  const [pendingListingType, setPendingListingType] = useState("all");
  const [pendingCounty, setPendingCounty] = useState<number | null>(null);
  const [pendingPropertyType, setPendingPropertyType] = useState("all");
  const [pendingMaxPrice, setPendingMaxPrice] = useState("");
  const [counties, setCounties] = useState<{ id: number; countyName: string }[]>([]);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Build query string for SWR
  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (listingType !== "all") params.append("listing_type", listingType);
    if (county) params.append("county_id", String(county));
    if (propertyType !== "all") params.append("property_type", propertyType);
    if (maxPrice) params.append("max_price", maxPrice);
    if (searchQuery) params.append("query", searchQuery);
    return params.toString();
  }, [listingType, county, propertyType, maxPrice, searchQuery]);


  const { data, error, isLoading, mutate } = useSWR(
      `/api/listings${queryString ? `?${queryString}` : ""}`,
      fetcher
  );

  const listings: Listing[] = (data as { data: Listing[] })?.data ?? [];
  useEffect(() => {
    const query = searchParams.get("query");
    const type = searchParams.get("type");
    const countyParam = searchParams.get("county_id");
    const propertyTypeParam = searchParams.get("property_type");
    if (query) {
      setSearchQuery(query);
      setPendingSearchQuery(query);
    }
    if (type) {
      setListingType(type);
      setPendingListingType(type);
    }
    if (countyParam) {
      setCounty(Number(countyParam));
      setPendingCounty(Number(countyParam));
    }
    if (propertyTypeParam) {
      setPropertyType(propertyTypeParam);
      setPendingPropertyType(propertyTypeParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const loadCounties = async () => {
      const res = await fetch("/api/counties");
      if (res.ok) {
        const data = await res.json();
        setCounties(data || []);
      }
    };
    loadCounties();
  }, []);

  const handleFilter = () => {
    setSearchQuery(pendingSearchQuery);
    setListingType(pendingListingType);
    setCounty(pendingCounty);
    setPropertyType(pendingPropertyType);
    setMaxPrice(pendingMaxPrice);
    const url = new URL(window.location.href);
    url.searchParams.set("query", pendingSearchQuery);
    url.searchParams.set("type", pendingListingType);
    pendingCounty ? url.searchParams.set("county_id", String(pendingCounty)) : url.searchParams.delete("county_id");
    pendingPropertyType ? url.searchParams.set("property_type", pendingPropertyType) : url.searchParams.delete("property_type");
    pendingMaxPrice ? url.searchParams.set("max_price", pendingMaxPrice) : url.searchParams.delete("max_price");
    window.history.pushState({}, "", url);
    mutate(); // revalidate SWR manually
  };

  if (isLoading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange"></div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="container mx-auto px-4 py-8 text-center">
          <h3 className="text-xl font-semibold text-red-600 mb-2">Error Loading Property Listings</h3>
          <p className="text-gray-600">{error.message}</p>
        </div>
    );
  }

  const filteredListings = listings.filter((listing) => {
    const q = searchQuery.toLowerCase();
    return (
        listing.heading.toLowerCase().includes(q) ||
        (listing.properties?.address?.toLowerCase().includes(q)) ||
        (listing.description?.toLowerCase().includes(q))
    );
  });

  return (
      <div className="container mx-auto px-4 py-8 pt-24 sm:pt-36 md:pt-24 lg:pt-8">
        <button onClick={() => router.push("/")} className="mb-4 text-orange flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <PropertyFilterBar
            listingType={pendingListingType}
            county={pendingCounty}
            propertyType={pendingPropertyType}
            counties={counties}
            maxPrice={pendingMaxPrice}
            searchQuery={pendingSearchQuery}
            onListingTypeChange={setPendingListingType}
            onCountyChange={setPendingCounty}
            onPropertyTypeChange={setPendingPropertyType}
            onMaxPriceChange={setPendingMaxPrice}
            onSearchQueryChange={setPendingSearchQuery}
            onFilter={handleFilter}
        />

        <p className="text-gray-600 mb-6">
          Found {filteredListings.length} listing{filteredListings.length !== 1 ? "s" : ""}
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2">
          {filteredListings.map((listing) => (
              <Link href={`/listings/${listing.id}`} key={listing.id} className="group">
                <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                  <div className="relative h-48">
                    <Image
                        src={
                            listing.properties?.image_urls?.[0] ??
                            "/images/products/placeholder-property.jpg"
                        }
                        alt={listing.heading}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${
                      listing.listing_type === 'rent' ? 'bg-blue-600' : 'bg-green-600'
                  }`}>
                    {listing.listing_type === 'rent' ? 'For Rent' : 'For Sale'}
                  </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                        {listing.heading}
                      </h3>
                      {listing.status && (
                          <span className={`text-xs px-2 py-1 rounded-full ${
                              listing.status === 'available' ? 'bg-green-100 text-green-800' :
                                  listing.status === 'sold' ? 'bg-red-100 text-red-800' :
                                      'bg-gray-100 text-gray-800'
                          }`}>
                      {listing.status}
                    </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2 truncate">
                      {listing.properties?.address}
                    </p>
                    <p className="text-xl font-bold text-orange">
                      {new Intl.NumberFormat("en-KE", {
                        style: "currency",
                        currency: "KES",
                        maximumFractionDigits: 0
                      }).format(listing.price)}
                      {listing.listing_type === "rent" && <span className="text-sm font-normal text-gray-600">/month</span>}
                    </p>
                  </div>
                </div>
              </Link>
          ))}
        </div>

        {filteredListings.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No property listings found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or check back later</p>
            </div>
        )}
      </div>
  );
};

export default ListingsPage;
