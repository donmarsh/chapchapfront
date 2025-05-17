import { createSlice } from "@reduxjs/toolkit";
import { Product } from "@/types/product";

type InitialState = {
  value: Product;
};

const initialState = {
  value: {
    id: 0,
    sub_category_id: 0,
    category_id: 0,
    store_id: 0,
    name: "",
    gross_price: 0,
    discount: 0,
    discount_type: "",
    net_price: 0,
    description: "",
    stock: 0,
    status: "",
    created_at: "",
    updated_at: "",
    deleted_at: null,
    images: [],
    store: null,
    category: null,
    sub_category: null,
    quantity: 0,
    attributes: [],
    modified_at: "",
    is_featured: false,
    is_active: true,
    is_deleted: false,
    is_archived: false,
    product_categories: [],
    product_sub_categories: [],
    stores: []
  } as unknown as Product
};

export const productDetails = createSlice({
  name: "productDetails",
  initialState,
  reducers: {
    updateproductDetails: (_, action) => {
      return {
        value: {
          ...action.payload,
        },
      };
    },
  },
});

export const { updateproductDetails } = productDetails.actions;
export default productDetails.reducer;
