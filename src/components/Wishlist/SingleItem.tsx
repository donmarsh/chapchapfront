import React, { useState } from "react";
import { AppDispatch } from "@/redux/store";
import { useDispatch } from "react-redux";
import { Product } from "@/types/product";
import { FoodItem } from "@/types/FoodItem";
import { removeItemFromWishlist } from "@/redux/features/wishlist-slice";
import { addItemToCart } from "@/redux/features/cart-slice";
import Image from "next/image";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

type WishlistSingleItem = (Product & { quantity: number }) | (FoodItem & { quantity: number });

interface SingleItemProps {
  item: WishlistSingleItem;
}

const getImageUrl = (item: WishlistSingleItem, activeImageIndex: number) => {
  if ("image_urls" in item && Array.isArray(item.image_urls) && item.image_urls.length > 0) {
    return item.image_urls[activeImageIndex] || '/images/placeholder.png';
  }
  if ("image_url" in item && item.image_url) {
    return item.image_url;
  }
  return '/images/placeholder.png';
};

const getDisplayPrice = (item: WishlistSingleItem) => {
  if ("discount" in item && item.discount && item.discount > 0 && item.net_price !== undefined) {
    return item.net_price;
  }
  if ("gross_price" in item && item.gross_price !== undefined) {
    return item.gross_price;
  }
  if ("price" in item && item.price !== undefined) {
    return Number(item.price);
  }
  return 0;
};

const SingleItem = ({ item }: SingleItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleRemoveFromWishlist = () => {
    dispatch(removeItemFromWishlist(item.id));
  };

  const handleAddToCart = () => {
    dispatch(
      addItemToCart({
        ...item,
        quantity: 1,
      })
    );
  };

  const currentImageUrl = getImageUrl(item, activeImageIndex);
  const displayPrice = getDisplayPrice(item);

  return (
    <div className="flex items-center border-t border-gray-3 py-5 px-10">
      <div className="min-w-[83px]">
        <button
          onClick={() => handleRemoveFromWishlist()}
          aria-label="button for remove product from wishlist"
          className="flex items-center justify-center rounded-lg max-w-[38px] w-full h-9.5 bg-gray-2 border border-gray-3 ease-out duration-200 hover:bg-red-light-6 hover:border-red-light-4 hover:text-red"
        >
          <svg
            className="fill-current"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.19509 8.22222C8.92661 7.95374 8.49131 7.95374 8.22282 8.22222C7.95433 8.49071 7.95433 8.92601 8.22282 9.1945L10.0284 11L8.22284 12.8056C7.95435 13.074 7.95435 13.5093 8.22284 13.7778C8.49133 14.0463 8.92663 14.0463 9.19511 13.7778L11.0006 11.9723L12.8061 13.7778C13.0746 14.0463 13.5099 14.0463 13.7784 13.7778C14.0469 13.5093 14.0469 13.074 13.7784 12.8055L11.9729 11L13.7784 9.19451C14.0469 8.92603 14.0469 8.49073 13.7784 8.22224C13.5099 7.95376 13.0746 7.95376 12.8062 8.22224L11.0006 10.0278L9.19509 8.22222Z"
              fill=""
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.0007 1.14587C5.55835 1.14587 1.14648 5.55773 1.14648 11C1.14648 16.4423 5.55835 20.8542 11.0007 20.8542C16.443 20.8542 20.8548 16.4423 20.8548 11C20.8548 5.55773 16.443 1.14587 11.0007 1.14587ZM2.52148 11C2.52148 6.31713 6.31774 2.52087 11.0007 2.52087C15.6836 2.52087 19.4798 6.31713 19.4798 11C19.4798 15.683 15.6836 19.4792 11.0007 19.4792C6.31774 19.4792 2.52148 15.683 2.52148 11Z"
              fill=""
            />
          </svg>
        </button>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex items-center justify-center rounded-[5px] bg-gray-2 max-w-[80px] w-full h-17.5">
          <Image src={currentImageUrl} alt={item.name} width={80} height={80} />
        </div>
        <div>
          <h3 className="text-dark ease-out duration-200 hover:text-blue">
            <Link href={`/${"image_urls" in item ? "products" : "foods"}/${item.id}`}>{item.name}</Link>
          </h3>
          <p className="text-custom-sm">Price: KES {displayPrice}</p>
          <p className="text-custom-sm">Quantity: {item.quantity}</p>
          <button
            onClick={handleAddToCart}
            className="bg-orange hover:bg-orange-700 text-white px-4 py-1 rounded mt-2"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleItem;
