// ─── types/index.ts — The Universal Contract ────────────────────────────────
// Every service, adapter, and component speaks ONLY these types.
// This file is the single source of truth for the entire Shopzova data model.

// ─── Product ─────────────────────────────────────────────────────────────────

export interface Product {
  // Core Identity
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;

  // Categorisation (Amazon/Meesho-style taxonomy)
  category: string;           // e.g. "clothing"
  categoryGroup: string;      // e.g. "fashion"
  subcategory?: string;       // e.g. "kurtas"
  tags?: string[];            // ["trending", "new", "summer-2026"]

  // Pricing (INR)
  price: number;              // selling price
  originalPrice: number;      // MRP / strikethrough
  discount: number;           // % off
  currency: "INR";            // future-proof for multi-currency

  // Media
  image: string;              // primary image URL
  images: string[];           // full gallery array (index 0 = primary)

  // Variants & Sizing
  variants?: ProductVariant[];
  sizes?: string[];
  sizeType?: "clothing" | "shoes" | "watches" | "none";
  colors?: ProductColor[];

  // Social Proof
  rating: number;
  reviewCount: number;
  badge?: "New" | "Hot" | "Sale" | "Trending";

  // Gender / Audience
  gender?: "male" | "female" | "unisex" | "kids";

  // Stock & Fulfillment
  inStock: boolean;
  stockCount?: number;

  // Source Tracking (critical for multi-supplier)
  source: "mock" | "supabase" | "cjdropshipping" | "baapstore" | "manual";
  externalId?: string;        // CJ product ID, BaapStore SKU, etc.
  supplierSku?: string;

  // SEO
  metaTitle?: string;
  metaDescription?: string;

  // Timestamps
  createdAt?: string;
  updatedAt?: string;
}

// ─── Product Variant ─────────────────────────────────────────────────────────

export interface ProductVariant {
  id: string;
  name: string;               // e.g. "Red / XL"
  sku: string;
  price: number;
  originalPrice: number;
  image?: string;
  inStock: boolean;
  attributes: Record<string, string>; // { color: "Red", size: "XL" }
}

// ─── Product Color ───────────────────────────────────────────────────────────

export interface ProductColor {
  name: string;               // "Navy Blue"
  hex: string;                // "#1a2b4c"
  image?: string;             // color swatch image
}

// ─── Filters ─────────────────────────────────────────────────────────────────

export interface ProductFilters {
  query?: string;
  category?: string;
  categoryGroup?: string;
  gender?: "male" | "female" | "unisex" | "kids";
  priceRange?: [number, number];
  rating?: number;
  colors?: string[];
  inStock?: boolean;
  sortBy?: "price-asc" | "price-desc" | "rating" | "newest" | "discount";
  page?: number;
  limit?: number;
}

// ─── Pagination ──────────────────────────────────────────────────────────────

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ─── Category ────────────────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  group: string;              // parent group name
  icon: string;               // Lucide icon name
  image: string;
  productCount?: number;
}

// ─── Category Group ──────────────────────────────────────────────────────────

export interface CategoryGroup {
  group: string;
  slug: string;
  categories: string[];       // category slugs
}

// ─── Cart ────────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  selectedVariantId?: string;
}

// ─── Banner ──────────────────────────────────────────────────────────────────

export interface Banner {
  id: string;
  image: string;
  headline: string;
  subtext: string;
  ctaText: string;
  ctaLink: string;
  mobileImage?: string;       // separate crop for mobile
}

// ─── Order ───────────────────────────────────────────────────────────────────

export type OrderStatus =
  | "pending"        // created, awaiting payment
  | "paid"           // Razorpay payment confirmed
  | "processing"     // supplier order placed (CJ/BaapStore)
  | "shipped"        // tracking number received
  | "delivered"      // delivery confirmed
  | "cancelled"      // cancelled before shipping
  | "refunded";      // refund processed

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  slug: string;
  quantity: number;
  price: number;              // unit selling price at time of order (INR)
  originalPrice: number;      // for display / savings calculation
  selectedSize?: string;
  selectedColor?: string;
  selectedVariantId?: string;
  supplierSku?: string;       // CJ/BaapStore SKU for fulfilment
  externalId?: string;        // CJ pid for placing supplier order
  source: Product["source"];  // which supplier fulfils this item
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email?: string;           // optional email for order confirmation
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;            // "IN" by default
}

export interface Order {
  // Identity
  id: string;                 // internal order ID (UUID)
  userId?: string;            // Supabase auth user ID (null for guest checkout)

  // Items
  items: OrderItem[];

  // Pricing (INR rupees — convert to paise × 100 when calling Razorpay)
  subtotal: number;           // sum of (price × qty)
  shippingCharge: number;     // 0 for free shipping
  discount: number;           // coupon / promo discount
  total: number;              // subtotal + shippingCharge - discount

  // Shipping
  shippingAddress: ShippingAddress;

  // Payment
  status: OrderStatus;
  paymentMethod?: "razorpay" | "cod";
  razorpayOrderId?: string;   // from Razorpay order creation API
  razorpayPaymentId?: string; // from Razorpay success callback
  razorpaySignature?: string; // for server-side signature verification

  // Timestamps
  createdAt: string;          // ISO 8601
  updatedAt: string;
}

// ─── Razorpay ────────────────────────────────────────────────────────────────

export interface RazorpayOrderPayload {
  amount: number;             // in PAISE (rupees × 100) — Razorpay requirement
  currency: "INR";
  receipt: string;            // internal order ID for reconciliation
  notes?: Record<string, string>;
}

