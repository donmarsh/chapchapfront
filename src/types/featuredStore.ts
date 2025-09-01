import { Store } from "./store";

export interface FeaturedStore {
        id: number;
        created_at: string;
        deleted_at: string | null;
        modified_at: string;
        title: string;
        image_url: string;
        category_id: number;
        product_categories: {
            id: number;
            name: string;
            created_at: string;
            modified_at: string;
            deleted_at: string | null;
            image_url: string;
            is_featured: boolean;
        }
        stores?: Store[];
}
