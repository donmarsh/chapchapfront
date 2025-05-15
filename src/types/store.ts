export interface Store {
  id: number;
  name: string;
  telephone: string;
  email: string;
  logoUrl: string;
  address: string;
  category_id: number;
  subscription_expiry: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  users: {
    id: number;
    name: string;
    email: string;
  };
  product_categories: {
    id: number;
    name: string;
    created_at: string;
    modified_at: string;
    deleted_at: string | null;
  };
}

