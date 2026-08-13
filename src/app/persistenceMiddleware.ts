import type { Middleware } from "@reduxjs/toolkit";
import { saveToStorage } from "../utils/localStorage";
import { CART_STORAGE_KEY } from "../components/Cart/cartSlice";
import { WISHLIST_STORAGE_KEY } from "../components/Wishlist/wishlistSlice";
import type { CartItem, WishlistItem } from "../types/cart";

/** Minimal shape this middleware actually reads, to avoid a circular
 *  type dependency on the store's own RootState. */
interface PersistedState {
  cart: { items: CartItem[] };
  wishlist: { items: WishlistItem[] };
}

/**
 * Keeps the cart and wishlist slices persisted to localStorage.
 * Only writes when a cart/wishlist action actually fired (cheap
 * prefix check, avoids writing on every unrelated dispatch such as
 * RTK Query's internal actions).
 */
export const persistenceMiddleware: Middleware =
  (store) => (next) => (action) => {
    const result = next(action);

    if (typeof action === "object" && action !== null && "type" in action) {
      const actionType = (action as { type: string }).type;
      const state = store.getState() as PersistedState;

      if (actionType.startsWith("cart/")) {
        saveToStorage(CART_STORAGE_KEY, state.cart.items);
      }

      if (actionType.startsWith("wishlist/")) {
        saveToStorage(WISHLIST_STORAGE_KEY, state.wishlist.items);
      }
    }

    return result;
  };