import { useState } from "react";
import type { Product } from "../../types/product";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addToCart } from "../Cart/cartSlice";
import { addToWishlist } from "../Wishlist/wishlistSlice";
import { showSnackbar } from "../Snackbar/snackbarSlice";
import { getDiscountedPrice, formatPrice } from "../../utils/price";
import heartIcon from "../../assets/icons/heart-icon.svg";
import "../../styles/components/Product/ProductCard.css";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const isInCart = useAppSelector((state) =>
    state.cart.items.some((item) => item.id === product.id),
  );
  const isInWishlist = useAppSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id),
  );
  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage,
  );

  const handleAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        thumbnail: product.thumbnail,
        price: product.price,
        discountPercentage: product.discountPercentage,
      }),
    );
    dispatch(
      showSnackbar({
        message: "Successfully added to Cart",
        productTitle: product.title,
        productThumbnail: product.thumbnail,
        productPrice: finalPrice,
      }),
    );

    setTimeout(() => setIsAdding(false), 3000);
  };

  const handleAddToWishlist = () => {
    if (isInWishlist) return;

    dispatch(
      addToWishlist({
        id: product.id,
        title: product.title,
        thumbnail: product.thumbnail,
        price: product.price,
        discountPercentage: product.discountPercentage,
      })
    );
    dispatch(
      showSnackbar({
        message: "Successfully added to wishlist",
        productTitle: product.title,
        productThumbnail: product.thumbnail,
        productPrice: finalPrice,
      })
    );
  };

  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-card__image"
        />

        {hasDiscount && (
          <span className="product-card__discount">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <div className="product-card__hover-actions">
          <button
            className={`product-card__icon-btn ${
              isInWishlist ? "product-card__icon-btn--active" : ""
            }`}
            aria-label={isInWishlist ? "Already in wishlist" : "Add to wishlist"}
            onClick={handleAddToWishlist}
            disabled={isInWishlist}
          >
            <img
              src={heartIcon}
              alt=""
            />
          </button>
        </div>
      </div>

      <div className="product-card__info">
        <p className="product-card__title">{product.title}</p>

        {product.brand && (
          <p className="product-card__brand">{product.brand}</p>
        )}

        <div className="product-card__price-row">
          {hasDiscount && (
            <span className="product-card__price-original">
              {formatPrice(product.price)}
            </span>
          )}
          <span className="product-card__price">{formatPrice(finalPrice)}</span>
        </div>
      </div>

      <button
        className="product-card__add-btn"
        onClick={handleAddToCart}
        disabled={isAdding}
      >
        {isAdding ? "Added" : isInCart ? "Add More" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
