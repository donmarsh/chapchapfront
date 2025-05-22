
export type Product = {
  id: number;
  sub_category_id: number;
  category_id: number;
  store_id: number;
  name: string;
  gross_price: number;
  discount: number;
  discount_type: string;
  net_price: number;
  quantity: number;
  description: string;
  attributes: Record<string, any>;
  created_at: string;
  modified_at: string;
  deleted_at: string | null;
  is_featured: boolean;
  product_categories: {
    id: number;
    name: string;
  };
  product_sub_categories: {
    id: number;
    name: string;
  };
  stores: {
    id: number;
    name: string;
  };
  images: {
    id: number;
    url: string;
  }[];
  averageRating: number;
}
