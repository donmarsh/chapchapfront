'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ProductGalleryProps {
  product: Product;
}

const ProductGallery = ({ product }: ProductGalleryProps) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
        {product.images?.[activeImageIndex]?.url ? (
          <Image
            src={`${API_URL}${product.images[activeImageIndex].url}`}
            alt={product.name}
            fill
            className="object-contain"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image Available
          </div>
        )}
      </div>
      
      {/* Thumbnails */}
      {product.images && product.images.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImageIndex(index)}
              className={`relative aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer transition-all ${
                activeImageIndex === index ? 'ring-2 ring-orange-dark' : 'hover:ring-2 hover:ring-orange'
              }`}
              type="button"
            >
              <Image
                src={`${API_URL}${image.url}`}
                alt={`${product.name} - Image ${index + 1}`}
                fill
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery; 