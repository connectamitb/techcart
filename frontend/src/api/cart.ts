import { apiClient } from './client';
import { Cart } from '@/types';
import { mockFetchCart, mockAddToCart } from './mock/data';

const MOCK = import.meta.env.VITE_MOCK === 'true';

export async function fetchCart(userId: string): Promise<Cart> {
  if (MOCK) return mockFetchCart(userId);
  const { data } = await apiClient.get<Cart>(`/cart/${userId}`);
  return data;
}

export async function addToCart(
  userId: string,
  productId: string,
  quantity: number
): Promise<Cart> {
  if (MOCK) return mockAddToCart(userId, productId, quantity);
  const { data } = await apiClient.post<Cart>(`/cart/${userId}/items`, {
    productId,
    quantity,
  });
  return data;
}
