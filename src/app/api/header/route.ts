import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function GET() {
    try {

        // Fetch all data in parallel
        const [servicesCategoriesResponse, productCategoriesResponse] = await Promise.all([
            fetch(`${API_URL}/services`),
            fetch(`${API_URL}/product-categories`),
        ]);



        // Parse responses
        const [serviceCategories, productCategories] = await Promise.all([
            servicesCategoriesResponse.json(),
            productCategoriesResponse.json()
        ]);

        return NextResponse.json({
            serviceCategories,
            productCategories
        });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch header data" },
            { status: 500 }
        );
    }
} 