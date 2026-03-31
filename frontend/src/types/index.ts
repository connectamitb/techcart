// ─────────────────────────────────────────────
// Frontend domain types — mirror the backend API responses
// ─────────────────────────────────────────────

export interface Product {
  productId: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  imageUrl: string;
  featured: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  subtotal: number;
  imageUrl: string;
}

export interface Cart {
  userId: string;
  items: CartItem[];
  itemCount: number;
  total: number;
  updatedAt: string;
}

export interface OrderLineItem {
  productId: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export type OrderStatus = 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';

export interface Order {
  orderId: string;
  userId: string;
  items: OrderLineItem[];
  itemCount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
}

export interface OrderSummary {
  orderId: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
}

export interface ProductListResponse {
  items: Product[];
  count: number;
  lastEvaluatedKey?: string;
}

export interface SearchResponse {
  query: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  results: Product[];
  count: number;
}

export interface OrderHistoryResponse {
  userId: string;
  orders: OrderSummary[];
  count: number;
}

export const CATEGORIES = [
  { value: 'headphones',   label: 'Headphones' },
  { value: 'keyboards',    label: 'Keyboards' },
  { value: 'mice',         label: 'Mice' },
  { value: 'monitors',     label: 'Monitors' },
  { value: 'webcams',      label: 'Webcams' },
  { value: 'speakers',     label: 'Speakers' },
  { value: 'chargers',     label: 'Chargers' },
  { value: 'accessories',  label: 'Accessories' },
] as const;
