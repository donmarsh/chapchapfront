import { createSlice, PayloadAction } from "@reduxjs/toolkit";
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
    quantity: 0,
    description: "",
    attributes: {},
    created_at: "",
    modified_at: "",
    deleted_at: null,
    is_featured: false,
    product_categories: {
      id: 0,
      name: ""
    },
    product_sub_categories: {
      id: 0,
      name: ""
    },
    stores: {
      id: 0,
      name: ""
    },
    images: []
  } as unknown as Product,
} as InitialState;

export const quickView = createSlice({
  name: "quickView",
  initialState,
  reducers: {
    updateQuickView: (_, action) => {
      return {
        value: {
          ...action.payload,
        },
      };
    },

    resetQuickView: () => {
      return {
        value: initialState.value,
      };
    },
  },
});

export const { updateQuickView, resetQuickView } = quickView.actions;
export default quickView.reducer;
