import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearch } from '@/hooks/useProducts';
import ProductGrid from '@/components/products/ProductGrid';
import { CATEGORIES } from '@/types';
import { cn } from '@/lib/utils';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [q, setQ] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') ?? '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') ?? '');
  const [showFilters, setShowFilters] = useState(false);

  const { results, count, loading } = useSearch({
    q: searchParams.get('q') ?? undefined,
    category: searchParams.get('category') ?? undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: Record<string, string> = {};
    if (q.trim())     params.q = q.trim();
    if (category)     params.category = category;
    if (minPrice)     params.minPrice = minPrice;
    if (maxPrice)     params.maxPrice = maxPrice;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setQ('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSearchParams({});
  };

  const hasFilters = searchParams.get('q') || searchParams.get('category') || searchParams.get('minPrice') || searchParams.get('maxPrice');

  return (
    <div className="container mx-auto max-w-7xl px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Search Products</h1>

      {/* Search form */}
      <form onSubmit={handleSearch} className="space-y-4 mb-8">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm transition',
              showFilters ? 'bg-brand-500/15 border-brand-500/50 text-brand-300' : 'bg-secondary border-border text-muted-foreground hover:text-foreground'
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
          <button
            type="submit"
            className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition"
          >
            Search
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-card border border-border rounded-xl">
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Min Price ($)</label>
              <input
                type="number"
                value={minPrice}
                onChange={e => setMinPrice(e.target.value)}
                placeholder="0"
                min="0"
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Max Price ($)</label>
              <input
                type="number"
                value={maxPrice}
                onChange={e => setMaxPrice(e.target.value)}
                placeholder="1000"
                min="0"
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        )}
      </form>

      {/* Results header */}
      {hasFilters && (
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {loading ? 'Searching...' : `${count} result${count !== 1 ? 's' : ''} found`}
          </p>
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition"
          >
            <X className="w-3 h-3" /> Clear all filters
          </button>
        </div>
      )}

      <ProductGrid
        products={results}
        loading={loading}
        columns={4}
        emptyMessage={hasFilters ? 'No products match your search' : 'Enter a search term to find products'}
      />
    </div>
  );
}
