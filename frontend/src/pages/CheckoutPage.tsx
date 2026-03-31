import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, ArrowLeft, Loader2, Lock } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { usePlaceOrder } from '@/hooks/useOrders';
import { formatPrice, getCategoryIcon } from '@/lib/utils';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, refreshCart, userId } = useCart();
  const { placeOrder, loading: ordering, error: orderError } = usePlaceOrder();

  // Simple form state — no real payment processing
  const [form, setForm] = useState({
    name: 'Demo User',
    email: 'demo@techcart.com',
    address: '123 Tech Street, Seattle, WA 98101',
  });

  useEffect(() => {
    refreshCart();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const order = await placeOrder(userId);
    if (order) {
      // Store orderId in sessionStorage so OrderConfirmPage can read it
      sessionStorage.setItem('lastOrder', JSON.stringify(order));
      navigate('/order-confirmation');
    }
  };

  const isEmpty = !cart || cart.items.length === 0;

  if (isEmpty) {
    return (
      <div className="container mx-auto max-w-2xl px-6 py-16 text-center">
        <p className="text-xl font-semibold text-muted-foreground mb-4">Your cart is empty</p>
        <Link to="/products" className="text-brand-400 hover:text-brand-300">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <CreditCard className="w-6 h-6 text-brand-400" />
        <h1 className="text-2xl font-bold">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
          {/* Shipping details */}
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <h2 className="font-semibold text-lg">Shipping Details</h2>

            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">Delivery Address</label>
              <textarea
                value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                required
                rows={2}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
              />
            </div>
          </div>

          {/* Payment (demo — not real) */}
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-lg">Payment</h2>
              <div className="flex items-center gap-1 text-xs text-emerald-400">
                <Lock className="w-3 h-3" />
                Demo Mode
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm text-muted-foreground mb-1.5">Card Number</label>
                <input
                  type="text"
                  defaultValue="4242 4242 4242 4242"
                  readOnly
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-2.5 text-sm text-muted-foreground cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-1.5">Expiry</label>
                <input
                  type="text"
                  defaultValue="12/28"
                  readOnly
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-2.5 text-sm text-muted-foreground cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-1.5">CVV</label>
                <input
                  type="text"
                  defaultValue="123"
                  readOnly
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-2.5 text-sm text-muted-foreground cursor-not-allowed"
                />
              </div>
            </div>

            <p className="text-xs text-muted-foreground/60">
              Demo app — no real payment processing. Clicking "Place Order" calls <code className="font-mono text-brand-300">POST /orders</code>.
            </p>
          </div>

          {orderError && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm">
              {orderError}
            </div>
          )}

          <div className="flex gap-3">
            <Link
              to="/cart"
              className="flex items-center gap-2 px-5 py-3 bg-secondary hover:bg-secondary/80 text-foreground rounded-xl transition text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Cart
            </Link>
            <button
              type="submit"
              disabled={ordering}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
            >
              {ordering ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Placing Order...</>
              ) : (
                <><Lock className="w-4 h-4" /> Place Order — {cart && formatPrice(cart.total)}</>
              )}
            </button>
          </div>
        </form>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-xl p-5 sticky top-24">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {cart?.items.map(item => (
                <div key={item.productId} className="flex items-center gap-3">
                  <span className="text-xl">{getCategoryIcon(item.category)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium shrink-0">{formatPrice(item.subtotal)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-brand-300">{cart && formatPrice(cart.total)}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Est. delivery: 4 business days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
