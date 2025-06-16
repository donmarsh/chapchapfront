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
    name: string;
    code: string;
  };
  sub_county_id?: number; 
  sub_county?: {
    id: number;
    name: string;
    code: string;
    county_id: number;
  };

}

