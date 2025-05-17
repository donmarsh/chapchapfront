'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItemToCart } from '@/redux/features/cart-slice';
import { addItemToWishlist } from '@/redux/features/wishlist-slice';
import { toast } from 'react-hot-toast';
import { Product } from '@/types/product';

interface ActionButtonsProps {
  product: Product;
}

export default function ActionButtons({ product }: ActionButtonsProps) {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!product) return;

    dispatch(
      addItemToCart({
        id: product.id,
        title: product.name,
        price: product.gross_price,
        discountedPrice: product.net_price,
        quantity,
        imgs: {
          thumbnails: product.images?.map(img => img.url) || [],
          previews: product.images?.map(img => img.url) || []
        }
      })
    );
    toast.success('Added to cart');
  };

  const handleAddToWishlist = () => {
    if (!product) return;

    dispatch(
      addItemToWishlist({
        id: product.id,
        title: product.name,
        price: product.gross_price,
        discountedPrice: product.net_price,
        quantity: 1,
        imgs: {
          thumbnails: product.images?.map(img => img.url) || [],
          previews: product.images?.map(img => img.url) || []
        }
      })
    );
    toast.success('Added to wishlist');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <button
        onClick={handleAddToCart}
        className="flex-1 bg-orange text-white px-6 py-3 rounded-lg hover:bg-orange-dark transition-colors flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        </svg>
        Add to Cart
      </button>
      <button
        onClick={handleAddToWishlist}
        className="flex-1 border border-blue text-blue px-6 py-3 rounded-lg hover:bg-blue hover:text-white transition-colors flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        </svg>
        Add to Wishlist
      </button>
    </div>
  );
} 