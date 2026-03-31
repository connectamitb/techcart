import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="container mx-auto max-w-7xl py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">
                Tech<span className="text-brand-400">Cart</span>
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Premium electronics and gadgets. Demo app for AWS performance testing with JMeter.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/products" className="hover:text-foreground transition">All Products</Link></li>
              <li><Link to="/products?category=headphones" className="hover:text-foreground transition">Headphones</Link></li>
              <li><Link to="/products?category=keyboards" className="hover:text-foreground transition">Keyboards</Link></li>
              <li><Link to="/products?category=monitors" className="hover:text-foreground transition">Monitors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/cart" className="hover:text-foreground transition">Cart</Link></li>
              <li><Link to="/orders" className="hover:text-foreground transition">Order History</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">AWS Stack</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>CloudFront CDN</li>
              <li>API Gateway</li>
              <li>Lambda Functions</li>
              <li>DynamoDB</li>
              <li>CloudWatch</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground">
            &copy; 2024 TechCart Demo. Built for JMeter performance testing education.
          </p>
          <p className="text-xs text-muted-foreground">
            Deployed on AWS Serverless
          </p>
        </div>
      </div>
    </footer>
  );
}
