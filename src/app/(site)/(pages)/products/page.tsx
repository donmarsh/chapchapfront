import React from 'react';
import ProductItem from '@/components/Common/ProductItem';
import Link from 'next/link';
import Categories from '@/components/Home/Categories';

async function getCategories() {
  try {
    const host = process.env.NEXT_PUBLIC_HOST_URL;
    const res = await fetch(`${host}/api/product-categories`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data || [];
  } catch (error) {
    return [];
  }
}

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
  const res = await fetch(`${API_URL}/api/products${queryString ? `?${queryString}` : ''}`, {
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
  const productsResponse = await getProducts(params);
  const products = productsResponse.data || [];
  const pagination = productsResponse.pagination || { total: 0, limit: 0, offset: 0, hasMore: false };

  // categories logic
  const allCategories = await getCategories();
  let displayCategories = allCategories;
  const selectedCategory = params.category as string;

  if (selectedCategory) {
    const parentCat = allCategories.find((c: any) => c.name.toLowerCase() === selectedCategory.toLowerCase());
    if (parentCat && parentCat.product_sub_categories && parentCat.product_sub_categories.length > 0) {
      displayCategories = parentCat.product_sub_categories.map((sub: any) => ({
        ...sub,
        parent_category_name: parentCat.name
      }));
    } else {
      displayCategories = [];
    }
  }

  // Pagination logic
  const currentOffset = Number(params.offset) || 0;
  const currentLimit = Number(params.limit) || pagination.limit || 20;
  const prevOffset = Math.max(0, currentOffset - currentLimit);
  const nextOffset = currentOffset + currentLimit;
  const hasPrev = currentOffset > 0;
  const hasNext = nextOffset < pagination.total;

  // Preserve other query params
  const getPageLink = (offset: number) => {
    const newParams = new URLSearchParams(params as any);
    newParams.set('offset', String(offset));
    newParams.set('limit', String(currentLimit));
    return `/products?${newParams.toString()}`;
  };

  return (
    <div className="max-w-[1440px] container mx-auto px-4 py-8 pt-24 sm:pt-36 md:pt-24 lg:pt-8">
      <Link href="/" className="inline-block bg-white text-orange py-2 rounded hover:bg-orange-600 mb-4">
        &lt;&nbsp;Back
      </Link>

      {displayCategories.length > 0 && (
        <div className="mb-8">
          <Categories categories={displayCategories} />
        </div>
      )}

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark mb-2">Products</h1>
        <p className="text-dark-4">
          Showing {products.length} of {pagination.total} products
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-2">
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

      {/* Pagination Controls */}
      {pagination.total > currentLimit && (
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="text-gray-500 text-sm text-center">
            Showing {currentOffset + 1} - {Math.min(currentOffset + products.length, pagination.total)} of {pagination.total} products
          </div>
          <div className="flex gap-2">
            <Link
              href={getPageLink(prevOffset)}
              className={`px-4 py-2 rounded bg-gray-200 text-gray-700 ${!hasPrev ? 'opacity-50 pointer-events-none' : ''}`}
              aria-disabled={!hasPrev}
            >
              Previous
            </Link>
            <Link
              href={getPageLink(nextOffset)}
              className={`px-4 py-2 rounded bg-gray-200 text-gray-700 ${!hasNext ? 'opacity-50 pointer-events-none' : ''}`}
              aria-disabled={!hasNext}
            >
              Next
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
