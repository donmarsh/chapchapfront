import React from "react";

export interface PropertyFilterBarProps {
  listingType: string;
  county: number | null;
  propertyType: string;
  counties: { id: number; countyName: string }[];
  maxPrice: string;
  searchQuery: string;
  onListingTypeChange: (type: string) => void;
  onCountyChange: (countyId: number | null) => void;
  onPropertyTypeChange: (type: string) => void;
  onMaxPriceChange: (val: string) => void;
  onSearchQueryChange: (val: string) => void;
  onFilter: () => void;
}

const propertyTypes = [
  { value: "all", label: "All" },
  { value: "house", label: "House" },
  { value: "land", label: "Land" },
  { value: "apartment", label: "Apartment" },
  { value: "commercial", label: "Commercial" },
  { value: "warehouse", label: "Warehouse" },

];

const listingTypes = [
  { value: "all", label: "All" },
  { value: "rent", label: "For Rent" },
  { value: "sale", label: "For Sale" },
];

const PropertyFilterBar: React.FC<PropertyFilterBarProps> = ({
  listingType,
  county,
  propertyType,
  counties,
  maxPrice,
  searchQuery,
  onListingTypeChange,
  onCountyChange,
  onPropertyTypeChange,
  onMaxPriceChange,
  onSearchQueryChange,
  onFilter,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter();
  };
  return (
    <form
      className="flex flex-row flex-wrap items-center gap-3 mb-4 w-full"
      onSubmit={handleSubmit}
    >
      <select
        value={listingType}
        onChange={(e) => onListingTypeChange(e.target.value)}
        className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange min-w-[110px] w-full sm:w-auto"
      >
        {listingTypes.map((type) => (
          <option key={type.value} value={type.value}>{type.label}</option>
        ))}
      </select>
      <select
        value={county ?? ""}
        onChange={(e) => onCountyChange(e.target.value ? Number(e.target.value) : null)}
        className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange min-w-[130px] w-full sm:w-auto"
      >
        <option value="">All Counties</option>
        {counties.map((county) => (
          <option key={county.id} value={county.id}>{county.countyName}</option>
        ))}
      </select>
      <select
        value={propertyType}
        onChange={(e) => onPropertyTypeChange(e.target.value)}
        className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange min-w-[130px] w-full sm:w-auto"
      >
        {propertyTypes.map((type) => (
          <option key={type.value} value={type.value}>{type.label}</option>
        ))}
      </select>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchQueryChange(e.target.value)}
        placeholder="Search..."
        className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange w-full sm:w-48"
      />
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => onMaxPriceChange(e.target.value)}
        placeholder="Max Price"
        className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange w-full sm:w-32"
        min={0}
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-lg bg-orange text-white font-semibold hover:bg-orange-600 transition-colors w-full sm:w-auto"
      >
        Search
      </button>
    </form>
  );
};

export default PropertyFilterBar;
