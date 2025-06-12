import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
        const { id } = await params;

    // Build the API URL for the specific listing
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/listings/${id}`;
    
    // Set up headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    // Fetch data from API
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers,
      cache: 'no-store'
    });

    // Handle 404 specifically
    if (response.status === 404) {
      return NextResponse.json(
        { error: "Listing not found" },
        { status: 404 }
      );
    }

    // Parse the response data
    const data = await response.json();

    // Handle other error responses from the API
    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || `Failed to fetch listing with ID: ${id}` },
        { status: response.status }
      );
    }

    // Return successful response
    return NextResponse.json(data);
  } catch (error) {
    console.error(`Error fetching listing:`, error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}