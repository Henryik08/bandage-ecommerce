import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { WishlistItem } from "../../types/cart";
import { loadFromStorage } from "../../utils/localStorage";

export const WISHLIST_STORAGE_KEY = "bandage_wishlist";

interface WishlistState {
  items: WishlistItem[];
}

const initialState: WishlistState = {
  items: loadFromStorage<WishlistItem[]>(WISHLIST_STORAGE_KEY, []),
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;
