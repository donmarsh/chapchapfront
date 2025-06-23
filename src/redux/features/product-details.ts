import { createSlice } from "@reduxjs/toolkit";
import { Product } from "@/types/product";
import { FoodItem } from "@/types/FoodItem";

type ProductDetailsType = Product | FoodItem;

type InitialState = {
  value: ProductDetailsType;
};

const initialState: InitialState = {
  value: {} as ProductDetailsType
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
