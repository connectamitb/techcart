// ─────────────────────────────────────────────
// Domain types shared across all Lambda handlers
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
  userId: string;
  productId: string;
  quantity: number;
  addedAt: string;
  // TTL for automatic cart expiry (30 days)
  expiresAt: number;
}

export interface CartItemEnriched {
  productId: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  subtotal: number;
  imageUrl: string;
}

export interface CartResponse {
  userId: string;
  items: CartItemEnriched[];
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

// ─────────────────────────────────────────────
// API request/response shapes
// ─────────────────────────────────────────────

export interface AddToCartRequest {
  productId: string;
  quantity: number;
}

export interface CreateOrderRequest {
  userId: string;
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

export interface ErrorResponse {
  error: string;
  message: string;
  requestId?: string;
}
