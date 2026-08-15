import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { removeFromWishlist } from "./wishlistSlice";
import { addToCart } from "../Cart/cartSlice";
import { showSnackbar } from "../Snackbar/snackbarSlice";
import { getDiscountedPrice, formatPrice } from "../../utils/price";
import "../../styles/components/WishlistPopup.css";

interface WishlistPopupProps {
  onClose: () => void;
}

function WishlistPopup({ onClose }: WishlistPopupProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.wishlist.items);

  const handleMoveToCart = (item: (typeof items)[number]) => {
    dispatch(
      addToCart({
        id: item.id,
        title: item.title,
        thumbnail: item.thumbnail,
        price: item.price,
        discountPercentage: item.discountPercentage,
      }),
    );
    dispatch(removeFromWishlist(item.id));
    dispatch(
      showSnackbar({
        message: "Moved to cart",
        productTitle: item.title,
        productThumbnail: item.thumbnail,
        productPrice: getDiscountedPrice(item.price, item.discountPercentage),
      }),
    );
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup__header">
          <h3>Your Wishlist</h3>
          <button
            className="popup__close"
            onClick={onClose}
            aria-label="Close wishlist"
          >
            &times;
          </button>
        </div>

        {items.length === 0 ? (
          <p className="popup__empty">Your wishlist is empty.</p>
        ) : (
          <ul className="popup__list">
            {items.map((item) => (
              <li key={item.id} className="wishlist-item">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="wishlist-item__thumb"
                />
                <div className="wishlist-item__info">
                  <p className="wishlist-item__title">{item.title}</p>
                  <p className="wishlist-item__price">
                    {formatPrice(
                      getDiscountedPrice(item.price, item.discountPercentage),
                    )}
                  </p>
                </div>
                <div className="wishlist-item__actions">
                  <button
                    className="wishlist-item__move-to-cart"
                    onClick={() => handleMoveToCart(item)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="wishlist-item__remove"
                    onClick={() => dispatch(removeFromWishlist(item.id))}
                    aria-label={`Remove ${item.title}`}
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default WishlistPopup;
