/**
 * Razorpay Webhook Handler — app/api/razorpay/webhook/route.ts
 *
 * ─── WHY A ROUTE HANDLER (not a Server Action) ────────────────────────────────
 *
 *   Razorpay's servers POST to this URL externally (e.g. payment.captured,
 *   payment.failed). Server Actions are callable ONLY from your own Next.js
 *   app via a special internal POST format — external servers cannot call them.
 *
 *   More critically: signature verification requires the RAW request body
 *   (exactly as Razorpay sent it, byte-for-byte). Next.js parses the body
 *   before Server Actions receive it, breaking HMAC verification.
 *   A Route Handler with request.text() gives us the raw body.
 *
 * ─── SIGNATURE VERIFICATION ───────────────────────────────────────────────────
 *   Razorpay signs the webhook payload with RAZORPAY_WEBHOOK_SECRET (separate
 *   from RAZORPAY_KEY_SECRET). Verify: HMAC-SHA256(rawBody, webhookSecret)
 *   matches the x-razorpay-signature header.
 *
 * ─── EVENTS HANDLED ───────────────────────────────────────────────────────────
 *   payment.captured   — backup confirmation (primary is verifyPayment action)
 *   payment.failed     — mark order as failed, alert admin
 *   refund.processed   — mark order as refunded
 *
 * ─── SETUP IN RAZORPAY DASHBOARD ──────────────────────────────────────────────
 *   Dashboard → Settings → Webhooks → Add New
 *   URL: https://your-domain.com/api/razorpay/webhook
 *   Events: payment.captured, payment.failed, refund.processed
 *   Secret: set as RAZORPAY_WEBHOOK_SECRET in Vercel env vars
 *
 * ─── REQUIRED ENV VARS ────────────────────────────────────────────────────────
 *   RAZORPAY_WEBHOOK_SECRET  — from Razorpay Dashboard → Webhooks
 */

import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { updateOrderStatus } from "@/lib/services/order-service";

// ─── Types ────────────────────────────────────────────────────────────────────

interface RazorpayWebhookEvent {
  event: "payment.captured" | "payment.failed" | "refund.processed";
  payload: {
    payment?: {
      entity: {
        id: string;             // razorpay_payment_id
        order_id: string;       // razorpay_order_id
        amount: number;         // in paise
        currency: string;
        status: string;
        notes: {
          receipt?: string;     // our internal order ID
          [key: string]: string | undefined;
        };
      };
    };
    refund?: {
      entity: {
        id: string;
        payment_id: string;
        amount: number;
        notes: { receipt?: string };
      };
    };
  };
}

// ─── Signature Verification ───────────────────────────────────────────────────

function verifyWebhookSignature(
  rawBody: string,
  receivedSignature: string | null,
  secret: string
): boolean {
  if (!receivedSignature) return false;

  const expectedSig = createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  try {
    const sigBuffer = Buffer.from(receivedSignature, "hex");
    const expectedBuffer = Buffer.from(expectedSig, "hex");
    return (
      sigBuffer.length === expectedBuffer.length &&
      timingSafeEqual(sigBuffer, expectedBuffer)
    );
  } catch {
    return false;
  }
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(request: NextRequest): Promise<NextResponse> {
  // 1. Reject immediately if signature header is missing entirely.
  //    400 = "bad request, don't retry" — prevents Razorpay from endlessly
  //    retrying spoofed/malformed requests that will never pass verification.
  const signature = request.headers.get("x-razorpay-signature");
  if (!signature) {
    console.warn("[webhook] Missing x-razorpay-signature header");
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  // 2. Read raw body BEFORE any parsing (required for HMAC verification)
  const rawBody = await request.text();

  // 3. Verify webhook secret is configured (our fault → 500 so Razorpay retries)
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("[webhook] RAZORPAY_WEBHOOK_SECRET not set");
    return NextResponse.json({ error: "Misconfigured" }, { status: 500 });
  }

  // 4. Verify HMAC signature (bad sig → 400, don't retry)
  if (!verifyWebhookSignature(rawBody, signature, webhookSecret)) {
    console.warn("[webhook] Signature verification failed — possible replay attack");
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // 3. Parse and handle event
  let event: RazorpayWebhookEvent;
  try {
    event = JSON.parse(rawBody) as RazorpayWebhookEvent;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    switch (event.event) {
      // ── payment.captured ─────────────────────────────────────────────────────
      // Backup confirmation path. Primary verification happens in verifyPayment()
      // Server Action. This fires if the browser closes before verifyPayment runs.
      case "payment.captured": {
        const payment = event.payload.payment?.entity;
        if (!payment) break;

        const internalOrderId = payment.notes?.receipt;
        if (!internalOrderId) {
          console.warn("[webhook] payment.captured — no receipt in notes, skipping");
          break;
        }

        await updateOrderStatus(internalOrderId, "paid", {
          razorpayOrderId: payment.order_id,
          razorpayPaymentId: payment.id,
        });

        console.log(`[webhook] payment.captured — order ${internalOrderId} marked paid`);
        break;
      }

      // ── payment.failed ───────────────────────────────────────────────────────
      case "payment.failed": {
        const payment = event.payload.payment?.entity;
        if (!payment) break;

        const internalOrderId = payment.notes?.receipt;
        if (internalOrderId) {
          await updateOrderStatus(internalOrderId, "cancelled");
          console.log(`[webhook] payment.failed — order ${internalOrderId} cancelled`);
        }
        break;
      }

      // ── refund.processed ─────────────────────────────────────────────────────
      case "refund.processed": {
        const refund = event.payload.refund?.entity;
        if (!refund) break;

        const internalOrderId = refund.notes?.receipt;
        if (internalOrderId) {
          await updateOrderStatus(internalOrderId, "refunded");
          console.log(`[webhook] refund.processed — order ${internalOrderId} refunded`);
        }
        break;
      }

      default:
        // Log unknown events but always return 200 so Razorpay doesn't retry
        console.log(`[webhook] Unhandled event: ${(event as { event: string }).event}`);
    }
  } catch (err) {
    console.error("[webhook] Error processing event:", event.event, err);
    // Return 500 so Razorpay retries (it retries up to 3× over 24h)
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }

  // Always return 200 for handled events — Razorpay retries on non-2xx
  return NextResponse.json({ received: true }, { status: 200 });
}
