import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Cart, CartItem } from '@/types';
import { fetchCart, addToCart } from '@/api/cart';

const DEFAULT_USER_ID = import.meta.env.VITE_DEFAULT_USER_ID ?? 'user-001';

interface CartContextValue {
  userId: string;
  cart: Cart | null;
  loading: boolean;
  error: string | null;
  itemCount: number;
  refreshCart: () => Promise<void>;
  addItem: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [userId] = useState(DEFAULT_USER_ID);
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCart(userId);
      setCart(data);
    } catch {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const addItem = useCallback(async (productId: string, quantity: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await addToCart(userId, productId, quantity);
      setCart(data);
    } catch {
      setError('Failed to add item to cart');
      throw new Error('Failed to add item to cart');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const removeItem = useCallback(async (productId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await addToCart(userId, productId, 0);
      setCart(data);
    } catch {
      setError('Failed to remove item');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const itemCount = cart?.itemCount ?? 0;

  return (
    <CartContext.Provider value={{ userId, cart, loading, error, itemCount, refreshCart, addItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
