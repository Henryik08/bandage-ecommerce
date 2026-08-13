export interface CartItem {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
  quantity: number;
}

export interface WishlistItem {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
}