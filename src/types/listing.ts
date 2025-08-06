export type Listing = {
    storeAverageRating:number;
    storeRatingsCount:number;
    id: string;
  heading: string;
  description?: string;
  property_id: number;
  listing_type: 'rent' | 'sale';
  price: number;
  status?: 'available' | 'unavailable' | 'sold' | 'rented';
  available_from?: string;
  created_at?: string;
  updated_at?: string;
  properties?: {
    id?: number;
    title: string;
    address: string;
    city?: string;
    county?: {
        id: number;
      countyName: string;
    };
    sub_county?: {
      subCounty: string;
    };
    bedrooms?: number;
    bathrooms?: number;
    size?: number;
    image_urls?: string[];
    description?: string;
    property_types?: {
      name: string;
    };
    stores?: {
      id: number;
      name: string;
      description?: string;
      telephone: string;
      email: string;
      address: string;
      logoUrl?: string;
    };

  };
}
