/*
  Returns the final discounted price for a product, rounded to 2 decimals.
 */
export function getDiscountedPrice(price: number, discountPercentage: number): number {
  const discounted = price - (price * discountPercentage) / 100;
  return Math.round(discounted * 100) / 100;
}

/*
  Formats a number as a currency string, e.g. 9.99 -> "$9.99"
 */
export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}
