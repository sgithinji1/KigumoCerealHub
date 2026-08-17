export type Category = "All Products" | "Legumes & Pulses" | "Rice" | "Grains & Cereals" | "Flour & Milled Products" | "Herbs & Spices" | "Supplemented Foods" | "Packaged Foods" | "Others";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  unit: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = "Pending" | "Processing" | "Delivered" | "Cancelled";

export interface Order {
  id: number;
  trackingNo: string;
  customer: string;
  phone: string;
  location: string;
  email: string;
  total: number;
  status: OrderStatus;
  date: string;
  items: { product: Product; quantity: number }[];
}

export type Page = "shop" | "cart" | "checkout" | "admin" | "order-detail" | "orders";
