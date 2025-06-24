"use client";
import React, { useState, useEffect } from "react";

interface County {
  id: number;
  countyName: string;
}

interface CountyDropdownProps {
  selectedCounty: number | null;
  onSelectCounty: (countyId: number | null) => void;
}

const CountyDropdown: React.FC<CountyDropdownProps> = ({
  selectedCounty,
  onSelectCounty
}) => {
  const [counties, setCounties] = useState<County[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Fetch counties from API
  useEffect(() => {
    const fetchCounties = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/counties`);
        if (!response.ok) {
          throw new Error('Failed to fetch counties');
        }
        const data = await response.json();
        setCounties(data);
      } catch (error) {
        console.error('Error fetching counties:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounties();
  }, []);

  const handleCountySelect = (countyId: number | null) => {
    onSelectCounty(countyId);
    setShowDropdown(false);
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.county-dropdown')) {
        setShowDropdown(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative county-dropdown w-[130px] h-full">
      <button
        type="button"
        className="flex items-center justify-between w-full h-full bg-gray-1 border border-gray-3 border-r-0 rounded-l-full px-3 py-2.5 text-sm outline-none whitespace-nowrap"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        <span className="truncate mr-1">
          {loading ? 'Loading...' : 
            selectedCounty
            ? counties.find(c => c.id === selectedCounty)?.countyName || 'All Counties'
            : 'All Counties'}
        </span>
        <svg
          className="flex-shrink-0 fill-current"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 8.5L3 5.5H9L6 8.5Z"
            fill="currentColor"
          />
        </svg>
      </button>
      
      {showDropdown && (
        <div className="absolute left-0 top-full mt-1 w-full min-w-[130px] bg-white border border-gray-3 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
          <ul>
            <li>
              <button
                type="button"
                className="w-full text-left px-3 py-2 hover:bg-gray-1 text-sm"
                onClick={() => handleCountySelect(null)}
              >
                All Counties
              </button>
            </li>
            {counties.map(county => (
              <li key={county.id}>
                <button
                  type="button"
                  className="w-full text-left px-3 py-2 hover:bg-gray-1 text-sm"
                  onClick={() => handleCountySelect(county.id)}
                >
                  {county.countyName}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CountyDropdown;
