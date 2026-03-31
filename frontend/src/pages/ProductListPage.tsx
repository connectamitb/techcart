import { useSearchParams } from 'react-router-dom';
import { useProductList } from '@/hooks/useProducts';
import ProductGrid from '@/components/products/ProductGrid';
import CategorySidebar from '@/components/products/CategorySidebar';
import { CATEGORIES } from '@/types';

export default function ProductListPage() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') ?? undefined;

  const { data, loading, error } = useProductList(category);

  const categoryLabel = category
    ? CATEGORIES.find(c => c.value === category)?.label ?? category
    : 'All Products';

  return (
    <div className="container mx-auto max-w-7xl px-6 py-8">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{categoryLabel}</h1>
        {!loading && data && (
          <p className="text-sm text-muted-foreground mt-1">{data.count} products</p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <CategorySidebar />

        <div className="flex-1 min-w-0">
          {error ? (
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6 text-center">
              <p className="text-red-400 font-medium">Failed to load products</p>
              <p className="text-sm text-muted-foreground mt-1">Check your API configuration</p>
            </div>
          ) : (
            <ProductGrid
              products={data?.items ?? []}
              loading={loading}
              columns={3}
              emptyMessage={`No products found in ${categoryLabel}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
