import { apiClient } from './client';
import { Order, OrderHistoryResponse } from '@/types';
import { mockCreateOrder, mockFetchOrders } from './mock/data';

const MOCK = import.meta.env.VITE_MOCK === 'true';

export async function createOrder(userId: string): Promise<Order> {
  if (MOCK) return mockCreateOrder(userId);
  const { data } = await apiClient.post<Order>('/orders', { userId });
  return data;
}

export async function fetchOrders(userId: string): Promise<OrderHistoryResponse> {
  if (MOCK) return mockFetchOrders(userId);
  const { data } = await apiClient.get<OrderHistoryResponse>(`/orders/${userId}`);
  return data;
}
