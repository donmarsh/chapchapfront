// app/products/[id]/page.tsx
import React from 'react';
import Link from 'next/link';
import { Product } from '@/types/product';
import ActionButtons from '@/components/Product/ActionButtons';
import ProductGallery from '@/components/Product/ProductGallery';
import SimilarProducts from '@/components/Product/SimilarProducts';

const PROXY_API_URL = process.env.NEXT_PUBLIC_HOST_URL;

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${PROXY_API_URL}/api/products/${id}`, { 
    next: { revalidate: 60 } // ✅ revalidate every 60s
  });
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

async function getSimilarProducts(sub_category_id: number, exclude_id: number): Promise<Product[]> {
  const res = await fetch(`${PROXY_API_URL}/api/products?sub_category_id=${sub_category_id}`, {
    next: { revalidate: 60 } // ✅ also cached
  });
  if (!res.ok) return [];
  const response = await res.json();
  const all = response.data || [];
  return Array.isArray(all) ? all.filter((p) => p.id !== exclude_id) : [];
}

// // ✅ Pre-generate static params
// export async function generateStaticParams() {
//   const res = await fetch(`${PROXY_API_URL}/api/products`, {
//     next: { revalidate: 300 } // refresh product list every 5 min
//   });
//   const data = await res.json();

//   return (data?.data || []).map((p: Product) => ({
//     id: p.id.toString(),
//   }));
// }

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  const similarProducts = await getSimilarProducts(product.sub_category_id, product.id);

  return (
    <div key={product.id} className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <ProductGallery product={product} />

          {/* Product Info */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-dark mb-2">{product.name}</h1>

            {/* Store Info */}
            <div className="mb-4">
              <span className="text-dark-4">Sold by: </span>
              <Link 
                href={`/stores/${product.store_id}`}
                className="text-blue hover:text-blue-dark transition-colors"
              >
                {product.stores?.name || 'Unknown Store'}
              </Link>
            </div>

            {/* Price, description, buttons, etc. */}
            <ActionButtons product={product} />
          </div>
        </div>
      </div>
      <SimilarProducts products={similarProducts} />
    </div>
  );
}
