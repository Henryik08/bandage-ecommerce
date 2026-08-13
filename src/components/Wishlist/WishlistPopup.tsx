import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { removeFromWishlist } from "./wishlistSlice";
import "../../styles/components/WishlistPopup.css";

interface WishlistPopupProps {
  onClose: () => void;
}

function WishlistPopup({ onClose }: WishlistPopupProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.wishlist.items);

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup__header">
          <h3>Your Wishlist</h3>
          <button className="popup__close" onClick={onClose} aria-label="Close wishlist">
            &times;
          </button>
        </div>

        {items.length === 0 ? (
          <p className="popup__empty">Your wishlist is empty.</p>
        ) : (
          <ul className="popup__list">
            {items.map((item) => (
              <li key={item.id} className="wishlist-item">
                <img src={item.thumbnail} alt={item.title} className="wishlist-item__thumb" />
                <p className="wishlist-item__title">{item.title}</p>
                <button
                  className="wishlist-item__remove"
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  aria-label={`Remove ${item.title}`}
                >
                  🗑
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default WishlistPopup;
