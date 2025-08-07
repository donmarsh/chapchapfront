export interface FoodItem {
    ratingsCount: number;
    averageRating: number;
  id: number;
  store_id: number;
  section_id: number;
  name: string;
  description?: string;
  image_url?: string;
  price: string; // Decimal as string for JS compatibility
  is_available?: boolean;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  gross_price?: number;
  discount?: number;
  net_price?: number;
  quantity?: number;
  discount_type?: string;
  food_sections?: {
    id: number;
    name: string;
  };
  stores?: {
    id: number;
    name: string;
  };

}
