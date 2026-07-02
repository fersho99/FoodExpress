import { Product } from "@/lib/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
}

export interface DummyCart {
  id: number;
  products: CartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface NewCartPayload {
  userId: number;
  products: { id: number; quantity: number }[];
}
