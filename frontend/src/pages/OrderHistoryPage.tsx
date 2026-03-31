import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, Loader2, Clock, CheckCircle, Truck, Gift } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';
import { OrderStatus } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; Icon: React.ComponentType<{ className?: string }> }> = {
  CONFIRMED:  { label: 'Confirmed',  color: 'text-blue-400 bg-blue-400/10',   Icon: CheckCircle },
  PROCESSING: { label: 'Processing', color: 'text-amber-400 bg-amber-400/10', Icon: Clock       },
  SHIPPED:    { label: 'Shipped',    color: 'text-purple-400 bg-purple-400/10', Icon: Truck     },
  DELIVERED:  { label: 'Delivered',  color: 'text-emerald-400 bg-emerald-400/10', Icon: Gift    },
};

export default function OrderHistoryPage() {
  const { userId } = useCart();
  const { orders, loading, error, loadOrders } = useOrders();

  useEffect(() => {
    loadOrders(userId);
  }, [userId]);

  return (
    <div className="container mx-auto max-w-3xl px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Package className="w-6 h-6 text-brand-400" />
        <h1 className="text-2xl font-bold">Order History</h1>
        <span className="text-sm text-muted-foreground">({userId})</span>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Loader2 className="w-10 h-10 animate-spin text-brand-400" />
        </div>
      )}

      {error && (
        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6 text-center text-red-400">
          {error}
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="text-center py-20">
          <Package className="w-20 h-20 text-muted-foreground/20 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-muted-foreground mb-2">No orders yet</h2>
          <p className="text-sm text-muted-foreground mb-8">Place your first order to see it here</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-medium px-6 py-3 rounded-xl transition"
          >
            Browse Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {orders.map(order => {
          const statusConf = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.CONFIRMED;
          const StatusIcon = statusConf.Icon;

          return (
            <div
              key={order.orderId}
              className="bg-card border border-border rounded-xl p-5 hover:border-brand-500/30 transition"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Order ID</p>
                  <p className="font-mono font-bold text-brand-300">{order.orderId}</p>
                </div>
                <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full', statusConf.color)}>
                  <StatusIcon className="w-3 h-3" />
                  {statusConf.label}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Total</p>
                  <p className="font-bold">{formatPrice(order.total)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Items</p>
                  <p>{order.itemCount} item{order.itemCount > 1 ? 's' : ''}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Ordered</p>
                  <p>{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Est. Delivery</p>
                  <p className="text-brand-300">{formatDate(order.estimatedDelivery)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {orders.length > 0 && (
        <div className="mt-8 p-4 bg-card border border-border/50 rounded-xl">
          <p className="text-xs text-muted-foreground text-center">
            <span className="text-brand-300 font-mono">GET /orders/{userId}</span>
            {' '}— JMeter: use CSV Data Set Config for userId, JSON Extractor for orderId
          </p>
        </div>
      )}
    </div>
  );
}
