import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck, Star } from 'lucide-react';
import { useProductList } from '@/hooks/useProducts';
import ProductGrid from '@/components/products/ProductGrid';
import { CATEGORIES } from '@/types';
import { getCategoryIcon } from '@/lib/utils';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { data, loading } = useProductList(undefined, true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-background to-brand-950/30 border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-600/10 via-transparent to-transparent" />
        <div className="container mx-auto max-w-7xl px-6 py-20 md:py-28 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <Zap className="w-3.5 h-3.5" />
              Premium Electronics Store
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Next-Gen <br />
              <span className="text-gradient">Tech Gear</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Discover the latest headphones, keyboards, monitors, and more. Professional gear for creators, gamers, and developers.
            </p>

            {/* Hero search */}
            <form onSubmit={handleSearch} className="flex gap-2 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-brand-500 hover:bg-brand-400 text-white px-5 py-3 rounded-lg font-medium text-sm transition flex items-center gap-2"
              >
                Search
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Trust badges ────────────────────────────────────────── */}
      <section className="border-b border-border bg-card/50">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
            {[
              { icon: Truck,  label: 'Fast Shipping',       sub: '2-4 business days' },
              { icon: Shield, label: '2-Year Warranty',      sub: 'All products covered' },
              { icon: Star,   label: 'Top Rated',            sub: '4.8/5 avg rating' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3 py-2">
                <Icon className="w-5 h-5 text-brand-400 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground hidden sm:block">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category grid ───────────────────────────────────────── */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Shop by Category</h2>
          <Link to="/products" className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.value}
              to={`/products?category=${cat.value}`}
              className="flex flex-col items-center gap-2 p-4 bg-card border border-border rounded-xl hover:border-brand-500/50 hover:bg-brand-500/5 transition-all group"
            >
              <span className="text-3xl">{getCategoryIcon(cat.value)}</span>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition text-center leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured products ───────────────────────────────────── */}
      <section className="container mx-auto max-w-7xl px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <p className="text-sm text-muted-foreground mt-1">Hand-picked top picks for you</p>
          </div>
          <Link to="/products" className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
            All products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ProductGrid
          products={data?.items ?? []}
          loading={loading}
          columns={4}
          emptyMessage="No featured products at the moment"
        />
      </section>
    </div>
  );
}
