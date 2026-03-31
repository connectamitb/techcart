import { useState, useEffect } from 'react';
import { Product, ProductListResponse } from '@/types';
import { fetchProducts, fetchProductById, searchProducts } from '@/api/products';

export function useProductList(category?: string, featured?: boolean) {
  const [data, setData] = useState<ProductListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProducts({ category, featured })
      .then(res => { if (!cancelled) setData(res); })
      .catch(() => { if (!cancelled) setError('Failed to load products'); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [category, featured]);

  return { data, loading, error };
}

export function useProduct(productId: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProductById(productId)
      .then(res => { if (!cancelled) setProduct(res); })
      .catch(() => { if (!cancelled) setError('Product not found'); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [productId]);

  return { product, loading, error };
}

export function useSearch(params: { q?: string; category?: string; minPrice?: number; maxPrice?: number }) {
  const [results, setResults] = useState<Product[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasParams = params.q || params.category || params.minPrice !== undefined || params.maxPrice !== undefined;

  useEffect(() => {
    if (!hasParams) {
      setResults([]);
      setCount(0);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    searchProducts(params)
      .then(res => {
        if (!cancelled) {
          setResults(res.results);
          setCount(res.count);
        }
      })
      .catch(() => { if (!cancelled) setError('Search failed'); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [params.q, params.category, params.minPrice, params.maxPrice]);

  return { results, count, loading, error };
}
