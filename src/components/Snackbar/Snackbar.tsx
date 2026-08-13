import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { hideSnackbar } from "./snackbarSlice";
import { formatPrice } from "../../utils/price";
import "../../styles/components/Snackbar.css";

const AUTO_HIDE_MS = 3000;

function Snackbar() {
  const dispatch = useAppDispatch();
  const { visible, message, productTitle, productThumbnail, productPrice } =
    useAppSelector((state) => state.snackbar);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => dispatch(hideSnackbar()), AUTO_HIDE_MS);
    return () => clearTimeout(timer);
  }, [visible, dispatch]);

  if (!visible) return null;

  return (
    <div className="snackbar" role="status">
      <div className="snackbar__header">
        <span className="snackbar__message">{message}</span>
        <button
          className="snackbar__close"
          onClick={() => dispatch(hideSnackbar())}
          aria-label="Close notification"
        >
          &times;
        </button>
      </div>
      <div className="snackbar__body">
        <img src={productThumbnail} alt={productTitle} className="snackbar__thumb" />
        <div>
          <p className="snackbar__title">{productTitle}</p>
          <p className="snackbar__price">{formatPrice(productPrice)}</p>
        </div>
      </div>
    </div>
  );
}

export default Snackbar;
