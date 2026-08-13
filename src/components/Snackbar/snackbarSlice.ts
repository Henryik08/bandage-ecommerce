import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface SnackbarState {
  visible: boolean;
  message: string;
  productTitle: string;
  productThumbnail: string;
  productPrice: number;
}

const initialState: SnackbarState = {
  visible: false,
  message: "",
  productTitle: "",
  productThumbnail: "",
  productPrice: 0,
};

interface ShowSnackbarPayload {
  message: string;
  productTitle: string;
  productThumbnail: string;
  productPrice: number;
}

const snackbarSlice = createSlice({
  name: "snackbar",
  initialState,
  reducers: {
    showSnackbar: (state, action: PayloadAction<ShowSnackbarPayload>) => {
      state.visible = true;
      state.message = action.payload.message;
      state.productTitle = action.payload.productTitle;
      state.productThumbnail = action.payload.productThumbnail;
      state.productPrice = action.payload.productPrice;
    },
    hideSnackbar: (state) => {
      state.visible = false;
    },
  },
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;
export default snackbarSlice.reducer;
