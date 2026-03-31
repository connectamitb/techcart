// ─────────────────────────────────────────────
// Mock data — mirrors the real API responses
// Used when VITE_MOCK=true (local preview, no AWS needed)
// ─────────────────────────────────────────────

import { Product, Cart, Order, OrderHistoryResponse } from '@/types';

export const MOCK_PRODUCTS: Product[] = [
  {
    productId: 'prod-001',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'headphones',
    price: 299.99,
    stock: 45,
    description: 'Industry-leading noise canceling with Auto NC Optimizer. Up to 30-hour battery life with quick charging. Crystal clear hands-free calling with Multipoint connection.',
    imageUrl: '/images/prod-001.jpg',
    featured: true,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    productId: 'prod-002',
    name: 'Apple AirPods Pro (2nd Gen)',
    category: 'headphones',
    price: 249.00,
    stock: 62,
    description: 'Active Noise Cancellation and Transparency mode. Adaptive Audio seamlessly blends Transparency mode and ANC. H2 chip for up to 2x more noise cancellation.',
    imageUrl: '/images/prod-002.jpg',
    featured: true,
    createdAt: '2024-01-15T10:05:00Z',
  },
  {
    productId: 'prod-003',
    name: 'Bose QuietComfort 45 Headphones',
    category: 'headphones',
    price: 199.00,
    stock: 38,
    description: 'World-class noise cancellation with TriPort acoustic architecture. 24-hour battery with 15-minute quick charge.',
    imageUrl: '/images/prod-003.jpg',
    featured: false,
    createdAt: '2024-01-16T09:00:00Z',
  },
  {
    productId: 'prod-004',
    name: 'Keychron Q1 Pro Mechanical Keyboard',
    category: 'keyboards',
    price: 199.99,
    stock: 28,
    description: '75% wireless QMK/VIA compatible keyboard with hot-swappable Gateron G Pro switches. CNC machined aluminum body with south-facing RGB backlight.',
    imageUrl: '/images/prod-004.jpg',
    featured: true,
    createdAt: '2024-01-17T11:00:00Z',
  },
  {
    productId: 'prod-005',
    name: 'Logitech MX Keys S Keyboard',
    category: 'keyboards',
    price: 109.99,
    stock: 55,
    description: 'Smart Illumination adapts to environment lighting. Comfortable, quiet typing with perfect-stroke keys. Multi-OS compatible.',
    imageUrl: '/images/prod-005.jpg',
    featured: false,
    createdAt: '2024-01-17T11:30:00Z',
  },
  {
    productId: 'prod-006',
    name: 'Logitech MX Master 3S Mouse',
    category: 'mice',
    price: 99.99,
    stock: 72,
    description: '8K DPI sensor works on any surface including glass. MagSpeed Electromagnetic scrolling, near silent clicks.',
    imageUrl: '/images/prod-006.jpg',
    featured: true,
    createdAt: '2024-01-18T09:00:00Z',
  },
  {
    productId: 'prod-007',
    name: 'Razer DeathAdder V3 Pro',
    category: 'mice',
    price: 149.99,
    stock: 41,
    description: 'Focus Pro 30K optical sensor with up to 30,000 DPI. Ultra-lightweight 63g design. HyperSpeed wireless technology.',
    imageUrl: '/images/prod-007.jpg',
    featured: false,
    createdAt: '2024-01-18T10:00:00Z',
  },
  {
    productId: 'prod-008',
    name: 'LG 27GP850-B 27" QHD Monitor',
    category: 'monitors',
    price: 349.99,
    stock: 19,
    description: '27-inch QHD (2560x1440) Nano IPS display with 165Hz refresh rate. 1ms response time. NVIDIA G-SYNC Compatible.',
    imageUrl: '/images/prod-008.jpg',
    featured: true,
    createdAt: '2024-01-19T08:00:00Z',
  },
  {
    productId: 'prod-009',
    name: 'Samsung 32" 4K Curved Monitor',
    category: 'monitors',
    price: 499.99,
    stock: 12,
    description: '32-inch 4K UHD 1000R curved display. Quantum Dot technology for rich, realistic colors. AMD FreeSync Premium Pro.',
    imageUrl: '/images/prod-009.jpg',
    featured: false,
    createdAt: '2024-01-19T09:00:00Z',
  },
  {
    productId: 'prod-010',
    name: 'Logitech StreamCam Plus',
    category: 'webcams',
    price: 169.99,
    stock: 33,
    description: 'Full HD 1080p/60fps streaming webcam with AI-powered autofocus and auto-exposure. USB-C connectivity.',
    imageUrl: '/images/prod-010.jpg',
    featured: false,
    createdAt: '2024-01-20T10:00:00Z',
  },
  {
    productId: 'prod-011',
    name: 'Razer Kiyo Pro Ultra Webcam',
    category: 'webcams',
    price: 299.99,
    stock: 21,
    description: '4K/30fps and 1080p/60fps with Sony STARVIS 2 sensor. AI-powered autofocus. Exceptional low-light performance.',
    imageUrl: '/images/prod-011.jpg',
    featured: true,
    createdAt: '2024-01-20T11:00:00Z',
  },
  {
    productId: 'prod-012',
    name: 'Sonos Era 300 Smart Speaker',
    category: 'speakers',
    price: 449.00,
    stock: 25,
    description: 'Spatial audio speaker with Dolby Atmos support. Six drivers for immersive sound. Amazon Alexa built-in.',
    imageUrl: '/images/prod-012.jpg',
    featured: true,
    createdAt: '2024-01-21T09:00:00Z',
  },
  {
    productId: 'prod-013',
    name: 'Amazon Echo Studio',
    category: 'speakers',
    price: 199.99,
    stock: 48,
    description: 'High-fidelity smart speaker with Dolby Atmos and Sony 360 Reality Audio. Built-in Zigbee smart home hub.',
    imageUrl: '/images/prod-013.jpg',
    featured: false,
    createdAt: '2024-01-21T10:00:00Z',
  },
  {
    productId: 'prod-014',
    name: 'Anker 737 GaNPrime 120W Charger',
    category: 'chargers',
    price: 85.99,
    stock: 89,
    description: '3-port 120W GaN charger. Smart power distribution charges laptop + phone + earbuds simultaneously.',
    imageUrl: '/images/prod-014.jpg',
    featured: false,
    createdAt: '2024-01-22T08:00:00Z',
  },
  {
    productId: 'prod-015',
    name: 'Apple MagSafe 3-in-1 Charging Station',
    category: 'chargers',
    price: 149.00,
    stock: 37,
    description: 'Simultaneously charge iPhone, Apple Watch, and AirPods. MagSafe delivers up to 15W fast charging.',
    imageUrl: '/images/prod-015.jpg',
    featured: true,
    createdAt: '2024-01-22T09:00:00Z',
  },
  {
    productId: 'prod-016',
    name: 'Philips Hue Gradient Lightstrip 2m',
    category: 'accessories',
    price: 119.99,
    stock: 54,
    description: 'Multi-color gradient lighting for immersive TV and gaming ambiance. Works with Philips Hue Bridge.',
    imageUrl: '/images/prod-016.jpg',
    featured: false,
    createdAt: '2024-01-23T10:00:00Z',
  },
  {
    productId: 'prod-017',
    name: 'Elgato Stream Deck MK.2',
    category: 'accessories',
    price: 149.99,
    stock: 43,
    description: '15 customizable LCD keys for instant access to tools and actions. Plugin ecosystem for OBS, Zoom, Spotify.',
    imageUrl: '/images/prod-017.jpg',
    featured: true,
    createdAt: '2024-01-23T11:00:00Z',
  },
  {
    productId: 'prod-018',
    name: 'SteelSeries Arctis Nova Pro Headset',
    category: 'headphones',
    price: 349.99,
    stock: 22,
    description: 'Hi-Res certified audio with Infinity Power System. Active Noise Cancellation. Multiplatform compatible.',
    imageUrl: '/images/prod-018.jpg',
    featured: false,
    createdAt: '2024-01-24T09:00:00Z',
  },
  {
    productId: 'prod-019',
    name: 'Corsair K100 RGB Optical Keyboard',
    category: 'keyboards',
    price: 229.99,
    stock: 31,
    description: 'Corsair OPX optical-mechanical switches with 1mm actuation. Per-key RGB with 44-zone LightEdge.',
    imageUrl: '/images/prod-019.jpg',
    featured: false,
    createdAt: '2024-01-24T10:00:00Z',
  },
  {
    productId: 'prod-020',
    name: 'Twelve South HiRise Pro Desk Stand',
    category: 'accessories',
    price: 79.99,
    stock: 66,
    description: 'Adjustable aluminum laptop and monitor stand with built-in USB hub. Elevates screen to ergonomic eye level.',
    imageUrl: '/images/prod-020.jpg',
    featured: false,
    createdAt: '2024-01-25T10:00:00Z',
  },
];

// ── In-memory cart & orders (reset on page refresh — demo only) ──

type CartState = Record<string, number>; // productId → quantity

const cartStore: Record<string, CartState> = {};
const orderStore: Order[] = [];

function buildCart(userId: string): Cart {
  const state = cartStore[userId] ?? {};
  const items = Object.entries(state)
    .filter(([, qty]) => qty > 0)
    .map(([productId, quantity]) => {
      const product = MOCK_PRODUCTS.find(p => p.productId === productId)!;
      return {
        productId,
        name:     product.name,
        category: product.category,
        price:    product.price,
        quantity,
        subtotal: Math.round(product.price * quantity * 100) / 100,
        imageUrl: product.imageUrl,
      };
    });

  const total = items.reduce((s, i) => s + i.subtotal, 0);
  return {
    userId,
    items,
    itemCount: items.reduce((s, i) => s + i.quantity, 0),
    total: Math.round(total * 100) / 100,
    updatedAt: new Date().toISOString(),
  };
}

function delay(ms = 250): Promise<void> {
  return new Promise(r => setTimeout(r, ms));
}

// ── Mock API handlers ────────────────────────────────────────────

export async function mockFetchProducts(params?: { category?: string; featured?: boolean }) {
  await delay();
  let items = [...MOCK_PRODUCTS];
  if (params?.category)  items = items.filter(p => p.category === params.category);
  if (params?.featured)  items = items.filter(p => p.featured);
  return { items, count: items.length };
}

export async function mockFetchProductById(productId: string) {
  await delay(150);
  const product = MOCK_PRODUCTS.find(p => p.productId === productId);
  if (!product) throw new Error('Product not found');
  return product;
}

export async function mockSearchProducts(params: { q?: string; category?: string; minPrice?: number; maxPrice?: number }) {
  await delay(300);
  let results = [...MOCK_PRODUCTS];
  if (params.category) results = results.filter(p => p.category === params.category);
  if (params.q) {
    const q = params.q.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
  if (params.minPrice !== undefined) results = results.filter(p => p.price >= params.minPrice!);
  if (params.maxPrice !== undefined) results = results.filter(p => p.price <= params.maxPrice!);
  return { query: params.q ?? '', results, count: results.length, ...params };
}

export async function mockFetchCart(userId: string) {
  await delay(200);
  return buildCart(userId);
}

export async function mockAddToCart(userId: string, productId: string, quantity: number) {
  await delay(250);
  if (!cartStore[userId]) cartStore[userId] = {};
  if (quantity === 0) {
    delete cartStore[userId][productId];
  } else {
    cartStore[userId][productId] = quantity;
  }
  return buildCart(userId);
}

export async function mockCreateOrder(userId: string): Promise<Order> {
  await delay(400);
  const cart = buildCart(userId);
  if (cart.items.length === 0) throw new Error('Cart is empty');

  const orderId = `ord-${Math.random().toString(36).slice(2, 10)}`;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 4);

  const order: Order = {
    orderId,
    userId,
    items: cart.items.map(i => ({ ...i })),
    itemCount: cart.itemCount,
    total: cart.total,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    estimatedDelivery: deliveryDate.toISOString().split('T')[0],
  };

  orderStore.push(order);
  // Clear cart
  cartStore[userId] = {};
  return order;
}

export async function mockFetchOrders(userId: string): Promise<OrderHistoryResponse> {
  await delay(200);
  const orders = orderStore
    .filter(o => o.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(o => ({
      orderId:           o.orderId,
      total:             o.total,
      itemCount:         o.itemCount,
      status:            o.status,
      createdAt:         o.createdAt,
      estimatedDelivery: o.estimatedDelivery,
    }));
  return { userId, orders, count: orders.length };
}
