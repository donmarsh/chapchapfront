"use client";
import React from "react";
import { Store } from "@/types/store";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const StoreItem = ({ store }: { store: Store }) => {
  const router = useRouter()

  const handleCardClick = (e: React.MouseEvent) => {
    // if click originated from a link (the button), don't handle here
    const target = e.target as HTMLElement
    if (target.closest('a')) return
    router.push(`/stores/${store.id}`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      router.push(`/stores/${store.id}`)
    }
  }

  return (
    <div
      className="group bg-gray-100 rounded-lg shadow-md p-1 m-1 cursor-pointer"
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
    >
      <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-white shadow-1 min-h-[180px] mb-2">
        {store.is_verified && (
          <span className="absolute top-2 right-2 z-10 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            Verified
          </span>
        )}
        <Image src={`${store.logoUrl}`} alt={store.name} width={180} height={180} />
      </div>

      <h3 className="font-medium text-dark ease-out duration-200 hover:text-blue mb-1.5">{store.name}</h3>
      <p className="text-custom-sm text-gray-600 mb-1">{store.address}</p>
      <p className="text-custom-sm text-gray-600 mb-1">{store.telephone}</p>
      <p className="text-custom-sm text-gray-600 mb-1">{store.county?.countyName || 'N/A'}</p>
      <p className="text-custom-sm text-gray-600 mb-1">{store.sub_county?.subCounty || 'N/A'}</p>


      <Link href={`/stores/${store.id}`}>
        <button
          className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange hover:bg-orange-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange"
        >
          View Products
        </button>
      </Link>
    </div>
  )
}

export default StoreItem;
