import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import ActionButtons from '@/components/Product/ActionButtons';
import ProductGallery from '@/components/Product/ProductGallery';
import SimilarProducts from '@/components/Product/SimilarProducts';

const PROXY_API_URL = process.env.NEXT_PUBLIC_HOST_URL;
const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${PROXY_API_URL}/api/products/${id}`, { cache: 'no-store' });
  
  
  if (!res.ok) {
    throw new Error('Failed to fetch product');
  }
  
  return res.json();
}

async function getSimilarProducts(sub_category_id: number, exclude_id: number): Promise<Product[]> {
  const res = await fetch(`${PROXY_API_URL}/api/products?sub_category_id=${sub_category_id}`);
  if (!res.ok) return [];
  const all = await res.json();
  // Exclude the current product
  return Array.isArray(all) ? all.filter((p) => p.id !== exclude_id) : [];
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  const similarProducts = await getSimilarProducts(product.sub_category_id, product.id);
  return (
    <div key={product.id} className="container mx-auto px-4 py-8">
      {/* Removed Back Link */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <ProductGallery product={product} />

          {/* Product Info */}
          <div className="space-y-6">
            <div>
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

              {/* Price */}
              <div className="flex items-center gap-4 mb-4">
                {product.discount > 0 ? (
                  <>
                    <span className="text-2xl font-bold text-dark">
                      KES {product.net_price}
                    </span>
                    <span className="text-xl text-dark-4 line-through">
                      KES {product.gross_price}
                    </span>
                    <span className="bg-green text-white px-3 py-1 rounded text-sm">
                      {product.discount_type === 'percentage' ? (
                        `${product.discount}% OFF`
                      ) : (
                        `KES ${product.discount} OFF`
                      )}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-dark">
                    KES {product.gross_price}
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="prose max-w-none mb-6">
                <h2 className="text-xl font-semibold mb-2">Description</h2>
                <p className="text-dark-4">{product.description}</p>
              </div>

              {/* Action Buttons */}
              <ActionButtons product={product} />

              {/* Additional Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Category</h3>
                  <p className="text-dark-4">{product.product_categories?.name}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Sub Category</h3>
                  <p className="text-dark-4">{product.product_sub_categories?.name}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Stock Status</h3>
                  <p className="text-green">In Stock ({product.quantity} available)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Similar Products Section */}
      <SimilarProducts products={similarProducts} />
    </div>
  );
}
