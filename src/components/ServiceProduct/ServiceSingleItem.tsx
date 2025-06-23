"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { getImageUrl } from "@/utils/bunny-utils";
import { addItemToCart } from "@/redux/features/cart-slice";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { updateQuickView } from "@/redux/features/quickView-slice";

interface ProductSingleItemProps {
  item: Product;
}

const ProductSingleItem = ({ item }: ProductSingleItemProps) => {
  const { openModal } = useModalContext();
  const dispatch = useDispatch<AppDispatch>();

  const handleQuickView = () => {
    dispatch(updateQuickView(item));
    openModal();
  };

  const handleAddToCart = () => {
    dispatch(
      addItemToCart({
        ...item,
        quantity: 1,
      })
    );
  };

  const handleAddToWishlist = () => {
    dispatch(
      addItemToWishlist({
        ...item,
        quantity: 1,
      })
    );
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden">
      {/* Product Image */}
      <Link href={`/products/${item.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          {item.image_urls && item.image_urls.length > 0 && item.image_urls[0] ? (
            <Image
              src={getImageUrl(item.image_urls[0], 400, 400)}
              alt={item.name || 'Product image'}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={false}
              loading="lazy"
              quality={80}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
              No Image
            </div>
          )}

          {/* Quick View Button */}
          <button
            onClick={handleQuickView}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            aria-label="Quick view"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </button>

          {/* Discount Badge */}
          {item.discount > 0 && (
            <div className="absolute top-4 left-4 bg-green text-white text-xs font-medium px-2 py-1 rounded">
              {item.discount_type === 'percentage' ? (
                `${item.discount}% OFF`
              ) : (
                `KES ${item.discount} OFF`
              )}
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <Link href={`/products/${item.id}`}>
          <h3 className="text-lg font-semibold text-dark mb-2 hover:text-blue transition-colors">
            {item.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-dark">KES {item.net_price}</span>
          {item.gross_price > item.net_price && (
            <span className="text-lg text-gray-500 line-through">
              KES {item.gross_price}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-orange text-white py-2 px-4 rounded hover:bg-blue-dark transition-colors"
          >
            Add to Cart
          </button>
          <button
            onClick={handleAddToWishlist}
            className="w-10 h-10 rounded border border-gray-300 flex items-center justify-center hover:border-blue hover:text-blue transition-colors"
            aria-label="Add to wishlist"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductSingleItem;