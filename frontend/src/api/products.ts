import { apiClient } from './client';
import { Product, ProductListResponse, SearchResponse } from '@/types';
import { mockFetchProducts, mockFetchProductById, mockSearchProducts } from './mock/data';

const MOCK = import.meta.env.VITE_MOCK === 'true';

export async function fetchProducts(params?: {
  category?: string;
  featured?: boolean;
  lastKey?: string;
}): Promise<ProductListResponse> {
  if (MOCK) return mockFetchProducts(params);
  const { data } = await apiClient.get<ProductListResponse>('/products', { params });
  return data;
}

export async function fetchProductById(productId: string): Promise<Product> {
  if (MOCK) return mockFetchProductById(productId);
  const { data } = await apiClient.get<Product>(`/products/${productId}`);
  return data;
}

export async function searchProducts(params: {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}): Promise<SearchResponse> {
  if (MOCK) return mockSearchProducts(params) as Promise<SearchResponse>;
  const { data } = await apiClient.get<SearchResponse>('/search', { params });
  return data;
}
