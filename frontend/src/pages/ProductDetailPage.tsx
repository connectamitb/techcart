import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Package, Star, Loader2, Minus, Plus } from 'lucide-react';
import { useProduct } from '@/hooks/useProducts';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/toast-provider';
import { formatPrice, getCategoryIcon, getProductGradient, cn } from '@/lib/utils';

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const { product, loading, error } = useProduct(productId ?? '');
  const { addItem } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await addItem(product.productId, quantity);
      toast(`${product.name} (×${quantity}) added to cart`);
    } catch {
      toast('Failed to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto max-w-7xl px-6 py-16 flex justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-brand-400" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto max-w-7xl px-6 py-16 text-center">
        <p className="text-xl font-semibold text-muted-foreground">Product not found</p>
        <Link to="/products" className="mt-4 inline-flex items-center gap-2 text-brand-400 hover:text-brand-300">
          <ArrowLeft className="w-4 h-4" /> Back to products
        </Link>
      </div>
    );
  }

  const gradient = getProductGradient(product.productId);
  const icon = getCategoryIcon(product.category);
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  return (
    <div className="container mx-auto max-w-7xl px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link to="/" className="hover:text-foreground transition">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-foreground transition">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-foreground transition capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-foreground line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Product image */}
        <div className={cn('aspect-square rounded-2xl bg-gradient-to-br flex items-center justify-center text-9xl', gradient)}>
          <span>{icon}</span>
        </div>

        {/* Product details */}
        <div className="flex flex-col">
          {product.featured && (
            <div className="inline-flex items-center gap-1.5 bg-brand-500/10 text-brand-300 text-xs font-semibold px-3 py-1 rounded-full w-fit mb-4">
              <Star className="w-3.5 h-3.5 fill-current" />
              Featured Product
            </div>
          )}

          <p className="text-brand-400 text-sm font-medium capitalize mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold text-foreground mb-4 leading-tight">{product.name}</h1>

          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-extrabold">{formatPrice(product.price)}</span>
          </div>

          {/* Stock indicator */}
          <div className="flex items-center gap-2 mb-6">
            <div className={cn('w-2 h-2 rounded-full', isOutOfStock ? 'bg-red-400' : isLowStock ? 'bg-amber-400' : 'bg-emerald-400')} />
            <span className={cn('text-sm', isOutOfStock ? 'text-red-400' : isLowStock ? 'text-amber-400' : 'text-emerald-400')}>
              {isOutOfStock ? 'Out of stock' : isLowStock ? `Only ${product.stock} left in stock` : `${product.stock} in stock`}
            </span>
          </div>

          {/* Quantity + Add to Cart */}
          {!isOutOfStock && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-2 bg-secondary rounded-lg border border-border">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-2.5 hover:bg-background rounded-l-lg transition disabled:opacity-30"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="p-2.5 hover:bg-background rounded-r-lg transition disabled:opacity-30"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="flex items-center justify-center gap-2 w-full bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
              >
                {adding ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <ShoppingCart className="w-5 h-5" />
                )}
                {adding ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          )}

          {isOutOfStock && (
            <div className="flex items-center gap-2 p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400">
              <Package className="w-5 h-5 shrink-0" />
              <span>This product is currently out of stock</span>
            </div>
          )}

          {/* Product ID — useful for JMeter demos */}
          <div className="mt-8 pt-6 border-t border-border">
            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              <dt className="text-muted-foreground">Product ID</dt>
              <dd className="font-mono text-brand-300">{product.productId}</dd>
              <dt className="text-muted-foreground">Category</dt>
              <dd className="capitalize">{product.category}</dd>
              <dt className="text-muted-foreground">Added</dt>
              <dd>{new Date(product.createdAt).toLocaleDateString()}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
