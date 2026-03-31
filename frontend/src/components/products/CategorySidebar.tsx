import { Link, useSearchParams } from 'react-router-dom';
import { cn, getCategoryIcon } from '@/lib/utils';
import { CATEGORIES } from '@/types';
import { LayoutGrid } from 'lucide-react';

export default function CategorySidebar() {
  const [searchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') ?? '';

  return (
    <aside className="w-full md:w-52 shrink-0">
      <div className="bg-card border border-border rounded-xl p-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Categories</h3>

        <nav className="space-y-1">
          <Link
            to="/products"
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
              !activeCategory
                ? 'bg-brand-500/15 text-brand-300 font-medium'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
            )}
          >
            <LayoutGrid className="w-4 h-4 shrink-0" />
            All Products
          </Link>

          {CATEGORIES.map(cat => (
            <Link
              key={cat.value}
              to={`/products?category=${cat.value}`}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
                activeCategory === cat.value
                  ? 'bg-brand-500/15 text-brand-300 font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              <span className="text-base leading-none">{getCategoryIcon(cat.value)}</span>
              {cat.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
