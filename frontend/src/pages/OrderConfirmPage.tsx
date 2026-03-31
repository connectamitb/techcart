import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Copy, Check } from 'lucide-react';
import { Order } from '@/types';
import { formatPrice, formatDate, getCategoryIcon } from '@/lib/utils';

export default function OrderConfirmPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('lastOrder');
    if (stored) {
      try {
        setOrder(JSON.parse(stored));
      } catch {
        // malformed — ignore
      }
    }
  }, []);

  const copyOrderId = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!order) {
    return (
      <div className="container mx-auto max-w-2xl px-6 py-16 text-center">
        <p className="text-muted-foreground mb-4">No recent order found.</p>
        <Link to="/" className="text-brand-400 hover:text-brand-300">Go home</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-6 py-12">
      {/* Success header */}
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-emerald-500/15 border-2 border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-emerald-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground mb-2">Order Confirmed!</h1>
        <p className="text-muted-foreground">
          Your order has been placed successfully. You'll receive a confirmation shortly.
        </p>
      </div>

      {/* Order ID — highlighted for JMeter correlation teaching */}
      <div className="bg-brand-500/10 border border-brand-500/30 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-brand-300/70 uppercase tracking-wider font-medium mb-1">Order ID</p>
            <p className="text-xl font-mono font-bold text-brand-300">{order.orderId}</p>
            <p className="text-xs text-muted-foreground mt-1">
              This is a dynamic value — use <code className="text-brand-300">JSON Extractor: $.orderId</code> in JMeter
            </p>
          </div>
          <button
            onClick={copyOrderId}
            className="flex items-center gap-1.5 text-xs text-brand-300 hover:text-brand-200 bg-brand-500/20 hover:bg-brand-500/30 px-3 py-2 rounded-lg transition"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Order details */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Status</p>
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              {order.status}
            </span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total</p>
            <p className="font-bold text-lg">{formatPrice(order.total)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Ordered</p>
            <p className="text-sm">{formatDate(order.createdAt)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Est. Delivery</p>
            <p className="text-sm text-brand-300">{formatDate(order.estimatedDelivery)}</p>
          </div>
        </div>

        {/* Items */}
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-brand-400" />
            {order.itemCount} item{order.itemCount > 1 ? 's' : ''}
          </h3>
          <div className="space-y-2">
            {order.items.map(item => (
              <div key={item.productId} className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0">
                <span className="text-xl">{getCategoryIcon(item.category)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm line-clamp-1">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-medium">{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/orders"
          className="flex items-center justify-center gap-2 flex-1 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition"
        >
          View Order History
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 flex-1 bg-secondary hover:bg-secondary/80 text-foreground py-3 rounded-xl transition text-sm"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
