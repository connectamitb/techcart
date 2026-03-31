import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Package } from 'lucide-react';
import { Product } from '@/types';
import { cn, formatPrice, getCategoryIcon, getProductGradient } from '@/lib/utils';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/toast-provider';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    try {
      await addItem(product.productId, 1);
      toast(`${product.name} added to cart`);
    } catch {
      toast('Failed to add item', 'error');
    } finally {
      setAdding(false);
    }
  };

  const gradient = getProductGradient(product.productId);
  const icon = getCategoryIcon(product.category);
  const isLowStock = product.stock > 0 && product.stock <= 10;
  const isOutOfStock = product.stock === 0;

  return (
    <Link
      to={`/products/${product.productId}`}
      className={cn(
        'group flex flex-col rounded-xl border border-border bg-card overflow-hidden',
        'transition-all duration-200 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/10',
        'hover:-translate-y-0.5'
      )}
    >
      {/* Product image area */}
      <div className={cn('relative h-48 bg-gradient-to-br', gradient, 'flex items-center justify-center overflow-hidden')}>
        <span className="text-6xl select-none">{icon}</span>

        {product.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-brand-500/90 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-sm font-semibold text-muted-foreground">Out of Stock</span>
          </div>
        )}

        {/* Quick add button */}
        {!isOutOfStock && (
          <button
            onClick={handleAddToCart}
            disabled={adding}
            className={cn(
              'absolute bottom-3 right-3 p-2 rounded-lg bg-brand-500 text-white shadow-lg',
              'opacity-0 group-hover:opacity-100 transition-opacity duration-200',
              'hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            title="Add to cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Product info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-brand-400 font-medium capitalize mb-1">{product.category}</p>
            <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-brand-300 transition-colors">
              {product.name}
            </h3>
          </div>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
          <span className="text-lg font-bold text-foreground">{formatPrice(product.price)}</span>

          <div className="flex items-center gap-1 text-xs">
            {isOutOfStock ? (
              <span className="text-red-400 flex items-center gap-1">
                <Package className="w-3 h-3" /> Out of stock
              </span>
            ) : isLowStock ? (
              <span className="text-amber-400">Only {product.stock} left</span>
            ) : (
              <span className="text-emerald-400">{product.stock} in stock</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
