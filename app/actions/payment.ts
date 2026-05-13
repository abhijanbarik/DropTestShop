"use server";

/**
 * Payment Server Actions — app/actions/payment.ts
 *
 * ─── WHY SERVER ACTIONS (not Route Handlers) ──────────────────────────────────
 *
 *   ✅ createRazorpayOrder()  → Server Action
 *      Triggered by the "Pay Now" button in the UI. The 'use server' directive
 *      keeps RAZORPAY_KEY_SECRET on the server. revalidatePath() works
 *      automatically to update cart/order state after success.
 *
 *   ✅ verifyRazorpayPayment() → Server Action
 *      Triggered from the client after Razorpay's onSuccess callback fires.
 *      Verifies the HMAC signature server-side before marking the order as paid.
 *
 *   ❌ Webhook (payment.captured) → NOT a Server Action — see:
 *      app/api/razorpay/webhook/route.ts
 *      Razorpay's servers POST to the webhook externally. Server Actions are
 *      only callable from your own Next.js app via POST with a special header.
 *      A Route Handler with raw body access is required for HMAC verification.
 *
 * ─── RAZORPAY FEE BUFFER ──────────────────────────────────────────────────────
 *
 *   Pricing formula: Selling Price = (CJ Cost × 3–4×) + Shipping + Ad Cost
 *   Add +2.5% buffer on the final selling price to protect margins:
 *
 *   Method               Fee    GST on fee   Total cost
 *   ─────────────────────────────────────────────────────
 *   UPI / Debit / Credit  2%    +18% on fee   ~2.36%
 *   International card    3%    +18% on fee   ~3.54%
 *
 *   Settlement: T+2 business days for domestic payments.
 *
 * ─── REQUIRED ENV VARS ────────────────────────────────────────────────────────
 *   NEXT_PUBLIC_RAZORPAY_KEY_ID   — safe to expose (used in browser to open modal)
 *   RAZORPAY_KEY_SECRET           — server-only (HMAC signing + order creation)
 *   RAZORPAY_WEBHOOK_SECRET       — server-only (webhook signature verification)
 */

import { createHash, createHmac, timingSafeEqual } from "crypto";
import { revalidatePath } from "next/cache";
import {
  createOrder,
  updateOrderStatus,
  buildRazorpayPayload,
} from "@/lib/services/order-service";
import type { CartItem, ShippingAddress } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface InitiatePaymentInput {
  cartItems: CartItem[];
  shippingAddress: ShippingAddress;
  userId?: string;
  shippingCharge?: number;
  discount?: number;
}

export interface InitiatePaymentResult {
  success: boolean;
  // Passed to the Razorpay checkout modal in the browser
  razorpayOrderId?: string;
  orderId?: string;           // internal Shopzova order ID
  amount?: number;            // in paise
  currency?: "INR";
  keyId?: string;             // NEXT_PUBLIC_RAZORPAY_KEY_ID
  prefillName?: string;
  prefillContact?: string;
  error?: string;
}

export interface VerifyPaymentInput {
  orderId: string;            // internal Shopzova order ID
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export interface VerifyPaymentResult {
  success: boolean;
  error?: string;
}

// ─── Action 1: Initiate Payment ───────────────────────────────────────────────
// Called from the "Pay Now" button. Creates a Shopzova order, then a
// Razorpay order, and returns the config needed to open the Razorpay modal.

export async function initiatePayment(
  input: InitiatePaymentInput
): Promise<InitiatePaymentResult> {
  try {
    const { cartItems, shippingAddress, userId, shippingCharge = 0, discount = 0 } = input;

    // 1. Create internal order (Supabase stub → persisted in Phase 2)
    const order = await createOrder(
      cartItems,
      shippingAddress,
      userId,
      shippingCharge,
      discount
    );

    // 2. Build Razorpay payload
    const rzpPayload = buildRazorpayPayload(
      order.id,
      order.items,
      shippingCharge,
      discount
    );

    // 3. Call Razorpay API to create an order
    // TODO: Phase 3 — uncomment when razorpay package is installed
    // const Razorpay = (await import("razorpay")).default;
    // const razorpay = new Razorpay({
    //   key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
    //   key_secret: process.env.RAZORPAY_KEY_SECRET!,
    // });
    // const rzpOrder = await razorpay.orders.create(rzpPayload);

    // Stub response — replace with rzpOrder.id in Phase 3
    const rzpOrderId = `rzp_stub_${order.id}`;

    // 4. Persist the Razorpay order ID back to the internal order
    await updateOrderStatus(order.id, "pending", {
      razorpayOrderId: rzpOrderId,
    });

    return {
      success: true,
      razorpayOrderId: rzpOrderId,
      orderId: order.id,
      amount: rzpPayload.amount,
      currency: "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      prefillName: shippingAddress.fullName,
      prefillContact: shippingAddress.phone,
    };
  } catch (err) {
    console.error("[payment-action] initiatePayment failed:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Payment initiation failed",
    };
  }
}

// ─── Action 2: Verify Payment ─────────────────────────────────────────────────
// Called from the client immediately after Razorpay's onSuccess callback.
// Verifies the HMAC signature to confirm the payment is legitimate before
// marking the order as paid.
//
// IMPORTANT: This is the primary verification path for the happy flow.
// The webhook (payment.captured) is a backup for cases where the browser
// closes before this action fires.

export async function verifyPayment(
  input: VerifyPaymentInput
): Promise<VerifyPaymentResult> {
  try {
    const {
      orderId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = input;

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      throw new Error("RAZORPAY_KEY_SECRET not set");
    }

    // Razorpay signature = HMAC-SHA256(orderId + "|" + paymentId, key_secret)
    const body = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    // timingSafeEqual prevents timing attacks
    const sigBuffer = Buffer.from(razorpaySignature, "hex");
    const expectedBuffer = Buffer.from(expectedSignature, "hex");

    const isValid =
      sigBuffer.length === expectedBuffer.length &&
      timingSafeEqual(sigBuffer, expectedBuffer);

    if (!isValid) {
      console.warn("[payment-action] Signature mismatch for order:", orderId);
      return { success: false, error: "Payment verification failed" };
    }

    // Update order status to paid
    await updateOrderStatus(orderId, "paid", {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    // Revalidate cart and order pages
    revalidatePath("/cart");
    revalidatePath(`/orders/${orderId}`);

    return { success: true };
  } catch (err) {
    console.error("[payment-action] verifyPayment failed:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Verification failed",
    };
  }
}
