import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    headphones:  '🎧',
    keyboards:   '⌨️',
    mice:        '🖱️',
    monitors:    '🖥️',
    webcams:     '📷',
    speakers:    '🔊',
    chargers:    '🔌',
    accessories: '🎮',
  };
  return icons[category] ?? '📦';
}

// Deterministic gradient colors for product cards (no real images needed)
export function getProductGradient(productId: string): string {
  const gradients = [
    'from-blue-600/30 to-indigo-900/50',
    'from-violet-600/30 to-purple-900/50',
    'from-cyan-600/30 to-blue-900/50',
    'from-teal-600/30 to-emerald-900/50',
    'from-indigo-600/30 to-violet-900/50',
    'from-sky-600/30 to-cyan-900/50',
    'from-blue-500/30 to-slate-900/50',
    'from-purple-600/30 to-indigo-900/50',
  ];
  const idx = productId.charCodeAt(productId.length - 1) % gradients.length;
  return gradients[idx];
}
