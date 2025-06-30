export interface Store {
  id: number;
  name: string;
  description?: string;
  logoUrl?: string;
  banner_url?: string;
  telephone?: string;
  email?: string;
  longitude?: number;
  latitude?: number;
  category_id: number;
  address?: string;
  created_at: string;
  updated_at: string;
  county_id?: number;
  county?: {
    id: number;
    countyName: string;
    code: string;
  };
  product_categories?:{
    name:string
  }
  averageRating?: number;
  ratingsCount?: number;
  sub_county_id?: number; 
  sub_county?: {
    id: number;
    subCounty: string;
    code: string;
    county_id: number;
  };
  store_services?: Array<{
    id: number;
    store_id: number;
    sub_service_id: number;
    created_at: string;
    updated_at: string;
    sub_services?: {
      id: number;
      name: string;
      service_id: number;
      services?: {
        id: number;
        name: string;
      };
    };
  }>;
  is_verified?: boolean;
  social_media_links?: Array<{
    id: number;
    url: string;
    social_media_site_id: number;
    created_at: string;
    updated_at: string;
    deleted_at?: string;
    social_media_sites?: {
      id: number;
      name: string;
      image_url?: string;
      created_at: string;
      updated_at: string;
      deleted_at?: string;
    };
  }>;
}

