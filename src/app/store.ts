import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../components/Cart/cartSlice";
import wishlistReducer from "../components/Wishlist/wishlistSlice";
import snackbarReducer from "../components/Snackbar/snackbarSlice";
import { productsApi } from "./productsApi";
import { persistenceMiddleware } from "./persistenceMiddleware";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    snackbar: snackbarReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware, persistenceMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
