"use client";
import React from "react";
import Link from "next/link";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { addItemToCart } from "@/redux/features/cart-slice";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { Store } from "@/types/store";

interface ServiceSingleItemProps {
  item: Store;
}

const ServiceSingleItem = ({ item }: ServiceSingleItemProps) => {


  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4">
        {/* Store Services Details */}
        {item.store_services && item.store_services.length > 0 && (
          <div className="mt-3">
            <div className="font-semibold text-sm mb-1 text-gray-700">Services Offered:</div>
            <ul className="flex flex-wrap gap-2">
              {item.store_services.map((ss) => (
                <li key={ss.id} className="bg-blue-50 border border-blue-200 rounded px-2 py-1 text-xs flex items-center gap-1">
                  <span>{ss.sub_services?.name}</span>
                  {ss.sub_services?.services && (
                    <span className="text-gray-500">({ss.sub_services.services.name})</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceSingleItem;