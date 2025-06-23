import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/product";
import { FoodItem } from "@/types/FoodItem";

type QuickViewType = Product | FoodItem;

type InitialState = {
  value: QuickViewType;
};

const initialState: InitialState = {
  value: {} as QuickViewType,
};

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
        value: {} as QuickViewType,
      };
    },
  },
});

export const { updateQuickView, resetQuickView } = quickView.actions;
export default quickView.reducer;
