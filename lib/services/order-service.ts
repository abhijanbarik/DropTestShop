/**
 * Order Service — Stub
 *
 * ⚠️  SERVER-ONLY — import only from Server Actions or Route Handlers.
 *     ✔️  app/actions/payment.ts (Server Action) — calls createOrder, buildRazorpayPayload
 *     ✔️  app/api/razorpay/webhook/route.ts (Route Handler) — calls updateOrderStatus
 *     ❌  Client Components — use lib/hooks/useProductData.ts instead
 *
 * Phase 1 (now):   cartItemsToOrderItems(), buildRazorpayPayload() — pure transforms
 * Phase 2 (later): createOrder(), getOrder(), updateOrderStatus() — backed by Supabase
 * Phase 3 (later): Razorpay SDK in app/actions/payment.ts — initiatePayment() stub ready
 *
 * Required env vars:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *   NEXT_PUBLIC_RAZORPAY_KEY_ID  (safe to expose — opens browser modal)
 *   RAZORPAY_KEY_SECRET          (server-only — signs orders + verifies payments)
 *   RAZORPAY_WEBHOOK_SECRET      (server-only — verifies webhook HMAC signature)
 */

import { randomUUID } from "crypto";
import type {
  CartItem,
  Order,
  OrderItem,
  OrderStatus,
  RazorpayOrderPayload,
  ShippingAddress,
} from "@/types";

// ─── Razorpay Fee Buffer ──────────────────────────────────────────────────────
// Factor this into your selling price formula:
//   Selling Price = (CJ Cost × 3–4×) + Shipping + Ad Cost + buffer
//
//   Method               Fee    GST on fee   Total
//   UPI / Debit / Credit  2%    +18% on fee   ~2.36%
//   International card    3%    +18% on fee   ~3.54%
//
// Settlement: T+2 business days for domestic payments.
export const RAZORPAY_FEE_RATE = 0.0236;       // 2.36% blended domestic rate
export const RAZORPAY_INTL_FEE_RATE = 0.0354;  // 3.54% for international cards

/** Apply Razorpay fee buffer to a rupee price (returns ceiling-rounded rupees) */
export function withRazorpayBuffer(
  priceRupees: number,
  international = false
): number {
  const rate = international ? RAZORPAY_INTL_FEE_RATE : RAZORPAY_FEE_RATE;
  return Math.ceil(priceRupees * (1 + rate));
}

// ─── CartItem → OrderItem Transformer ────────────────────────────────────────
// The single bridge between cart state and order line items.
// Called by initiatePayment() Server Action before building the Razorpay payload.


export function cartItemsToOrderItems(cartItems: CartItem[]): OrderItem[] {
  return cartItems.map((item) => ({
    productId: item.product.id,
    productName: item.product.name,
    productImage: item.product.image,
    slug: item.product.slug,
    quantity: item.quantity,
    price: item.product.price,
    originalPrice: item.product.originalPrice,
    selectedSize: item.selectedSize,
    selectedColor: item.selectedColor,
    selectedVariantId: item.selectedVariantId,
    supplierSku: item.product.supplierSku,
    externalId: item.product.externalId,
    source: item.product.source,
  }));
}

// ─── Order Amount Helpers ─────────────────────────────────────────────────────

/** Returns subtotal in INR rupees */
export function calcSubtotal(orderItems: OrderItem[]): number {
  return orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}

/** Returns amount in PAISE (required by Razorpay) */
export function toRazorpayAmount(rupees: number): number {
  return Math.round(rupees * 100);
}

/** Builds a Razorpay order payload from order items */
export function buildRazorpayPayload(
  orderId: string,
  orderItems: OrderItem[],
  shippingCharge = 0,
  discount = 0
): RazorpayOrderPayload {
  const subtotal = calcSubtotal(orderItems);
  const total = subtotal + shippingCharge - discount;

  return {
    amount: toRazorpayAmount(total),
    currency: "INR",
    receipt: orderId,
    notes: {
      itemCount: String(orderItems.length),
      source: orderItems[0]?.source ?? "mock",
    },
  };
}

// ─── Order CRUD Stubs ─────────────────────────────────────────────────────────
// Implement in Phase 2 when Supabase is connected.

export async function createOrder(
  cartItems: CartItem[],
  shippingAddress: ShippingAddress,
  userId?: string,
  shippingCharge = 0,
  discount = 0
): Promise<Order> {
  // TODO: Phase 2 — persist to Supabase
  // const supabase = createClient(url, serviceRoleKey);
  // const { data, error } = await supabase.from('orders').insert({ ... });

  const items = cartItemsToOrderItems(cartItems);
  const subtotal = calcSubtotal(items);
  const total = subtotal + shippingCharge - discount;
  const now = new Date().toISOString();

  // Stub — returns in-memory order object (not persisted)
  const order: Order = {
    id: randomUUID(),
    userId,
    items,
    subtotal,
    shippingCharge,
    discount,
    total,
    shippingAddress,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  console.log("[order-service] createOrder stub — not persisted:", order.id);
  return order;
}

export async function getOrder(orderId: string): Promise<Order | null> {
  // TODO: Phase 2 — query Supabase
  // const { data } = await supabase.from('orders').select('*').eq('id', orderId).single();
  console.log("[order-service] getOrder stub — not implemented:", orderId);
  return null;
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  paymentDetails?: {
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
  }
): Promise<void> {
  // TODO: Phase 2 — update Supabase row
  // await supabase.from('orders').update({ status, ...paymentDetails, updated_at: now })
  //   .eq('id', orderId);
  console.log("[order-service] updateOrderStatus stub:", orderId, "→", status);
}

// ─── Razorpay Integration Stub ────────────────────────────────────────────────
// Phase 3: call from a Next.js Route Handler (POST /api/checkout/create-order)

export async function createRazorpayOrder(
  payload: RazorpayOrderPayload
): Promise<{ razorpayOrderId: string }> {
  // TODO: Phase 3
  // const Razorpay = (await import('razorpay')).default;
  // const razorpay = new Razorpay({
  //   key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  //   key_secret: process.env.RAZORPAY_KEY_SECRET!,
  // });
  // const order = await razorpay.orders.create(payload);
  // return { razorpayOrderId: order.id };

  throw new Error(
    "createRazorpayOrder not yet implemented — install razorpay package and fill env vars"
  );
}
