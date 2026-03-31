import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Zap, Menu, X, Package } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { cn } from '@/lib/utils';

export default function NavBar() {
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setMobileOpen(false);
    }
  };

  const navLinks = [
    { to: '/products', label: 'All Products' },
    { to: '/products?category=headphones', label: 'Headphones' },
    { to: '/products?category=keyboards', label: 'Keyboards' },
    { to: '/products?category=monitors', label: 'Monitors' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      {/* Top bar */}
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white hidden sm:block">
              Tech<span className="text-brand-400">Cart</span>
            </span>
          </Link>

          {/* Search bar (desktop) */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/orders"
              className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition px-3 py-2 rounded-lg hover:bg-secondary"
            >
              <Package className="w-4 h-4" />
              <span>Orders</span>
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 text-sm text-foreground px-3 py-2 rounded-lg hover:bg-secondary transition"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-500 rounded-full text-xs font-bold flex items-center justify-center text-white">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
              <span className="hidden sm:block">Cart</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary text-muted-foreground"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Category nav (desktop) */}
        <nav className="hidden md:flex items-center gap-1 pb-2 border-t border-border/50 pt-2">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground hover:text-foreground px-3 py-1 rounded-md hover:bg-secondary transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto max-w-7xl py-3 space-y-2">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </form>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-muted-foreground hover:text-foreground px-3 py-2 rounded-md hover:bg-secondary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/orders"
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-muted-foreground hover:text-foreground px-3 py-2 rounded-md hover:bg-secondary"
            >
              Order History
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
