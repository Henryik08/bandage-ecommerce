import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { incrementQuantity, decrementQuantity, removeFromCart } from "./cartSlice";
import { getDiscountedPrice, formatPrice } from "../../utils/price";
import "../../styles/components/CartPopup.css";

interface CartPopupProps {
  onClose: () => void;
}

function CartPopup({ onClose }: CartPopupProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + getDiscountedPrice(item.price, item.discountPercentage) * item.quantity,
    0
  );

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup__header">
          <h3>Your Cart</h3>
          <button className="popup__close" onClick={onClose} aria-label="Close cart">
            &times;
          </button>
        </div>

        {items.length === 0 ? (
          <p className="popup__empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="popup__list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.thumbnail} alt={item.title} className="cart-item__thumb" />
                  <div className="cart-item__info">
                    <p className="cart-item__title">{item.title}</p>
                    <p className="cart-item__price">
                      {formatPrice(getDiscountedPrice(item.price, item.discountPercentage))}
                    </p>

                    {/* edge case - guarding against invalid/ambiguous quantity actions */}
                    <div className="cart-item__qty">
                      <button
                        onClick={() => dispatch(decrementQuantity(item.id))}
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.title}`}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => dispatch(incrementQuantity(item.id))}
                        aria-label={`Increase quantity of ${item.title}`}
                      >
                        +
                      </button>
                    </div>
                    
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    aria-label={`Remove ${item.title}`}
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>

            <div className="popup__footer">
              <span>Total</span>
              <span className="popup__total">{formatPrice(total)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPopup;
