import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Trash2, ArrowRight, ArrowLeft, Loader2, Package } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice, getCategoryIcon } from '@/lib/utils';

export default function CartPage() {
  const { cart, loading, refreshCart, removeItem } = useCart();

  useEffect(() => {
    refreshCart();
  }, []);

  if (loading && !cart) {
    return (
      <div className="container mx-auto max-w-4xl px-6 py-16 flex justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-brand-400" />
      </div>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <div className="container mx-auto max-w-4xl px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingCart className="w-6 h-6 text-brand-400" />
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        {cart && cart.itemCount > 0 && (
          <span className="bg-brand-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {cart.itemCount} item{cart.itemCount > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {isEmpty ? (
        <div className="text-center py-20">
          <Package className="w-20 h-20 text-muted-foreground/20 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-muted-foreground mb-2">Your cart is empty</h2>
          <p className="text-sm text-muted-foreground mb-8">Browse our catalog and add some great products</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-medium px-6 py-3 rounded-xl transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.items.map(item => (
              <div
                key={item.productId}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center text-3xl shrink-0">
                  {getCategoryIcon(item.category)}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.productId}`}
                    className="font-medium text-foreground hover:text-brand-300 transition line-clamp-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-0.5 capitalize">{item.category}</p>
                  <p className="text-xs font-mono text-muted-foreground/60 mt-1">{item.productId}</p>
                </div>

                {/* Qty × price */}
                <div className="text-right shrink-0">
                  <p className="text-sm text-muted-foreground">{formatPrice(item.price)} × {item.quantity}</p>
                  <p className="text-lg font-bold text-foreground">{formatPrice(item.subtotal)}</p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.productId)}
                  disabled={loading}
                  className="p-2 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 rounded-lg transition disabled:opacity-50"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}

            <Link
              to="/products"
              className="flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition mt-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue shopping
            </Link>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

              <div className="space-y-3 text-sm border-b border-border pb-4 mb-4">
                {cart.items.map(item => (
                  <div key={item.productId} className="flex justify-between gap-2">
                    <span className="text-muted-foreground line-clamp-1 flex-1">{item.name}</span>
                    <span className="shrink-0">{formatPrice(item.subtotal)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center font-semibold text-lg mb-6">
                <span>Total</span>
                <span className="text-brand-300">{formatPrice(cart.total)}</span>
              </div>

              <Link
                to="/checkout"
                className="flex items-center justify-center gap-2 w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3.5 rounded-xl transition"
              >
                Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* userId display — educational for JMeter */}
              <p className="text-xs text-center text-muted-foreground/50 mt-4">
                Cart for: <span className="font-mono">{cart.userId}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
