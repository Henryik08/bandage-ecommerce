import { useState, useCallback } from "react";

// Local UI state for the cart/wishlist popups. Kept out of Redux since
// "is this popup open" is transient view state, not app data that needs
// to be shared across components or persisted.

export function usePopups() {
  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);

  const openCart = useCallback(() => {
    setWishlistOpen(false);
    setCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setCartOpen(false), []);

  const openWishlist = useCallback(() => {
    setCartOpen(false);
    setWishlistOpen(true);
  }, []);

  const closeWishlist = useCallback(() => setWishlistOpen(false), []);

  return { isCartOpen, isWishlistOpen, openCart, closeCart, openWishlist, closeWishlist };
}
