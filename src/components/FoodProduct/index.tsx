"use client";
import React from "react";
import Image from "next/image";
import { Store } from "@/types/store";
import FoodSingleItem from "./FoodSingleItem";
import { FoodItem } from "@/types/FoodItem";

export interface FoodSection {
  id: number;
  name: string;
}



interface StoreFoodsProps {
  store: Store;
  foods: FoodItem[];
}

const StoreFoods = ({ store, foods }: StoreFoodsProps) => {
  const [selectedSection, setSelectedSection] = React.useState<number | null>(null);

  // Fix: Derive foodSections from foods.food_sections, and filter by food_sections.id
  const foodSections = React.useMemo(() => {
    const map = new Map<number, string>();
    foods.forEach(f => {
      if (f.food_sections && f.food_sections.id && f.food_sections.name) {
        map.set(f.food_sections.id, f.food_sections.name);
      }
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [foods]);

  return (
    <div className="container mx-auto pt-5 px-4 py-8">
      {/* Store Banner Section */}
      {store.banner_url && (
        <div className="relative w-full h-48 md:h-64 mb-8 rounded-lg overflow-hidden shadow-md">
          <Image
            src={store.banner_url}
            alt={`${store.name} banner`}
            fill
            className="object-fill"
            priority
          />
        </div>
      )}

      {/* Store Details Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Store Logo */}
          <div className="w-32 h-32 relative rounded-lg overflow-hidden bg-gray-100">
            {store.is_verified && (
              <span className="absolute top-2 right-2 z-10 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                Verified
              </span>
            )}
            {store.logoUrl ? (
              <Image
                src={`${store.logoUrl}`}
                alt={store.name}
                fill
                className="object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Logo
              </div>
            )}
          </div>

          {/* Store Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-dark mb-2">{store.name}</h1>
            {store.description && (
              <p className="text-gray-600 mb-4">{store.description}</p>
            )}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              {store.telephone && (
                <div className="flex items-center gap-2">
                  {/* phone icon */}
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-600">{store.telephone}</span>
                </div>
              )}
              {store.email && (
                <div className="flex items-center gap-2">
                  {/* email icon */}
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-600">{store.email}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Food Sections Filter Tabs */}
        {foodSections.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2 justify-center md:justify-start">
            <button
              className={`px-4 py-2 rounded font-semibold border transition-colors ${selectedSection === null ? 'bg-orange text-white border-orange' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}`}
              onClick={() => setSelectedSection(null)}
              type="button"
            >
              All
            </button>
            {foodSections.map((section) => (
              <button
                key={section.id}
                className={`px-4 py-2 rounded font-semibold border transition-colors ${selectedSection === section.id ? 'bg-orange text-white border-orange' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}`}
                onClick={() => setSelectedSection(section.id)}
                type="button"
              >
                {section.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Foods Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {(selectedSection
          ? foods.filter(f => f.food_sections && f.food_sections.id === selectedSection)
          : foods
        ).length > 0 ? (
          (selectedSection
            ? foods.filter(f => f.food_sections && f.food_sections.id === selectedSection)
            : foods
          ).map((food) => (
            <FoodSingleItem key={food.id} item={food} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">
              No food items available in this section.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreFoods;
