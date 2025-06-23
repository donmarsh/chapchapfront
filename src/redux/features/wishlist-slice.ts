import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { Product } from "@/types/product";
import { FoodItem } from "@/types/FoodItem";

type WishlistItem = (Product & { quantity: number }) | (FoodItem & { quantity: number });

type InitialState = {
  items: WishlistItem[];
};

const initialState: InitialState = {
  items: [],
};

export const wishlist = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addItemToWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const existingItem = state.items.find((item) => item.id === action.payload.id);

      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 0) + 1;
      } else {
        state.items.push(action.payload);
      }
    },
    removeItemFromWishlist: (state, action: PayloadAction<number>) => {
      const itemId = action.payload;
      state.items = state.items.filter((item) => item.id !== itemId);
    },
    removeAllItemsFromWishlist: (state) => {
      state.items = [];
    },
  },
});

export const selectWishlistItems = (state: RootState) => state.wishlistReducer.items;

export const { addItemToWishlist, removeItemFromWishlist, removeAllItemsFromWishlist } =
  wishlist.actions;
export default wishlist.reducer;
