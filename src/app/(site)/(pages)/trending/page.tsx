import React from 'react';
import ProductItem from "@/components/Common/ProductItem";
import Link from 'next/link';

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }) {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
        if (Array.isArray(value)) {
            value.forEach((v) => params.append(key, v));
        } else if (value) {
            params.append(key, value);
        }
    });

    const API_URL = process.env.NEXT_PUBLIC_HOST_URL;

    const queryString = params.toString();
    const res = await fetch(`${API_URL}/api/products/trending${queryString ? `?${queryString}` : ''}`, {
        cache: 'no-store'
    });

    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }

    return res.json();
}

type PageProps = {
    searchParams: Promise<{ [key: string]: string | string[] }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
    const params = await searchParams;
    const products = await getProducts(params);

    return (
        <div className="max-w-[1440px] container mx-auto px-4 pt-24 sm:pt-24 md:pt-24 lg:pt-8">
            <Link href="/" className="inline-block bg-white text-orange px-4 py-2 rounded hover:bg-orange-600">
                &lt;&nbsp;Back
            </Link>

            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-dark mb-2">Trending Products</h1>
                <p className="text-dark-4">
                    Showing {products.length} products
                </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-2">
                {products.length > 0 ? (
                    products.map((product) => (
                        <ProductItem key={product.id} item={product} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <p className="text-gray-500 text-lg">No products found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
