import { useState } from 'react';
import { Order, OrderSummary } from '@/types';
import { createOrder, fetchOrders } from '@/api/orders';

export function useOrders() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOrders(userId);
      setOrders(data.orders);
    } catch {
      setError('Failed to load order history');
    } finally {
      setLoading(false);
    }
  };

  return { orders, loading, error, loadOrders };
}

export function usePlaceOrder() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const placeOrder = async (userId: string): Promise<Order | null> => {
    setLoading(true);
    setError(null);
    try {
      const data = await createOrder(userId);
      setOrder(data);
      return data;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to place order';
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { order, loading, error, placeOrder };
}
