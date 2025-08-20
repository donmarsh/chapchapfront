import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Get the URL search params
    const { searchParams } = new URL(request.url);
    
    // Extract all query parameters
    const params = new URLSearchParams();
    const apiParams = [
      'property_id',
      'query',
      'listing_type',
      'status',
      'min_price',
      'max_price',
      'page',
      'limit',
      'offset',
      'county_id',
      'property_type', // Updated to match the new property type field
      'store_id'
    ];
    
    // Add any provided query params to our API request
    apiParams.forEach(param => {
      const value = searchParams.get(param);
      if (value) {
        params.append(param, value);
      }
    });
    
    // Build the API URL with query parameters
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/listings?${params.toString()}`;
    console.log("Fetching listings from:", apiUrl);
    // Set up headers with no auth
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    // Fetch data from API
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers,
      cache: 'no-store'
    });

    // Parse the response data
    const data = await response.json();

    // Handle error responses from the API
    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || 'Failed to fetch listings' },
        { status: response.status }
      );
    }

    // Return successful response
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching listings:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}