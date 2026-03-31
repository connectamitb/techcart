import { Product } from '@/types';
import ProductCard from './ProductCard';
import { Package } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  emptyMessage?: string;
  columns?: 2 | 3 | 4;
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden animate-pulse">
      <div className="h-48 bg-secondary" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-secondary rounded w-1/3" />
        <div className="h-4 bg-secondary rounded w-full" />
        <div className="h-4 bg-secondary rounded w-4/5" />
        <div className="h-3 bg-secondary rounded w-full mt-2" />
        <div className="h-3 bg-secondary rounded w-3/4" />
        <div className="flex justify-between pt-2 border-t border-border/50">
          <div className="h-5 bg-secondary rounded w-1/4" />
          <div className="h-4 bg-secondary rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid({ products, loading = false, emptyMessage = 'No products found', columns = 4 }: ProductGridProps) {
  const gridClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[columns];

  if (loading) {
    return (
      <div className={cn('grid gap-4', gridClass)}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Package className="w-16 h-16 text-muted-foreground/30 mb-4" />
        <p className="text-lg font-medium text-muted-foreground">{emptyMessage}</p>
        <p className="text-sm text-muted-foreground/60 mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className={cn('grid gap-4', gridClass)}>
      {products.map(product => (
        <ProductCard key={product.productId} product={product} />
      ))}
    </div>
  );
}
