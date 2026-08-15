// Product types
export interface Product {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  stock: number;
  brand?: string;
  thumbnail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}