"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import {
  MapPin,
  CreditCard,
  ChevronLeft,
  ShieldCheck,
  Truck,
  RotateCcw,
  Loader2,
  CheckCircle2,
  Package,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/stores/useCartStore";
import { useUIStore } from "@/stores/useUIStore";
import { formatPrice } from "@/lib/utils";
import { initiatePayment } from "@/app/actions/payment";
import type { ShippingAddress } from "@/types";

// ─── Field Component (defined outside to prevent re-mount on every render) ───────
interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  pattern?: string;
  autoComplete?: string;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = true,
  maxLength,
  pattern,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        pattern={pattern}
        autoComplete={autoComplete}
        className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
      />
    </div>
  );
}

// ─── Country Dial Codes ───────────────────────────────────────────────────────
const COUNTRY_DIAL_CODES: Record<string, string> = {
  IN: "+91",
  US: "+1",
  GB: "+44",
  AE: "+971",
  SG: "+65",
  AU: "+61",
  CA: "+1",
};

// ─── Countries ───────────────────────────────────────────────────────────────
const COUNTRIES = [
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪" },
  { code: "SG", name: "Singapore", flag: "🇸🇬" },
  { code: "AU", name: "Australia", flag: "🇦🇺" },
  { code: "CA", name: "Canada", flag: "🇨🇦" },
];

// ─── Indian States ───────────────────────────────────────────────────────────
const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

type Step = "address" | "review" | "success";

const FREE_SHIPPING_THRESHOLD = 999;

export default function CheckoutDrawer() {
  const { items, subtotal, totalItems, clearCart } = useCartStore();
  const { isCheckoutOpen, closeCheckout } = useUIStore();

  const [step, setStep] = useState<Step>("address");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Phone country code state
  const [phoneCountryCode, setPhoneCountryCode] = useState("IN");

  // Address form
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: "",
    phone: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    country: "IN",
  });

  const sub = subtotal();
  const shippingCharge = sub >= FREE_SHIPPING_THRESHOLD ? 0 : 49;
  const total = sub + shippingCharge;

  // ─── Validation ──────────────────────────────────────────────────────────
  const isAddressValid =
    address.fullName.trim().length >= 2 &&
    (phoneCountryCode === "IN"
      ? /^[6-9]\d{9}$/.test(address.phone)
      : address.phone.length >= 7) &&
    address.addressLine1.trim().length >= 5 &&
    address.city.trim().length >= 2 &&
    address.state.length > 0 &&
    (address.country === "IN"
      ? /^\d{6}$/.test(address.pincode)
      : address.pincode.length >= 4);

  // ─── Handlers ────────────────────────────────────────────────────────────
  const handleFieldChange = useCallback(
    (field: keyof ShippingAddress, value: string) => {
      setAddress((prev) => ({ ...prev, [field]: value }));
      setError(null);
    },
    [],
  );

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await initiatePayment({
        cartItems: items,
        shippingAddress: {
          ...address,
          phone: `${COUNTRY_DIAL_CODES[phoneCountryCode]}${address.phone}`,
        },
        shippingCharge,
      });

      if (!result.success) {
        setError(result.error ?? "Something went wrong");
        setLoading(false);
        return;
      }

      // TODO Phase 3: Open Razorpay modal here using result.razorpayOrderId
      // const rzp = new window.Razorpay({ key: result.keyId, order_id: result.razorpayOrderId, ... });
      // rzp.open();

      // Stub: simulate success
      clearCart();
      setStep("success");
    } catch {
      setError("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    closeCheckout();
    // Reset after animation
    setTimeout(() => {
      setStep("address");
      setError(null);
      setLoading(false);
    }, 300);
  };

  return (
    <Sheet open={isCheckoutOpen} onOpenChange={handleClose}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md md:max-w-lg flex flex-col p-0"
      >
        {/* Header */}
        <SheetHeader className="px-4 py-3 border-b border-border">
          <div className="flex items-center gap-3">
            {step !== "address" && step !== "success" && (
              <button
                onClick={() => setStep("address")}
                className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-accent transition-colors"
                aria-label="Go back"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <SheetTitle className="text-lg font-heading font-semibold flex-1">
              {step === "address" && "Shipping Details"}
              {step === "review" && "Review Order"}
              {step === "success" && "Order Placed!"}
            </SheetTitle>
          </div>
          {/* Step indicator */}
          {step !== "success" && (
            <div className="flex items-center gap-2 mt-2">
              {(["address", "review"] as const).map((s, i) => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-colors ${
                      step === s
                        ? "bg-brand text-brand-foreground"
                        : i < (step === "review" ? 1 : 0)
                          ? "bg-green-500 text-white"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i < (step === "review" ? 1 : 0) ? "✓" : i + 1}
                  </div>
                  {i < 1 && (
                    <div
                      className={`flex-1 h-0.5 rounded-full transition-colors ${
                        step === "review" ? "bg-brand" : "bg-border"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* ── Step 1: Address ──────────────────────────────────── */}
            {step === "address" && (
              <motion.div
                key="address"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-4 space-y-4"
              >
                {/* Full Name — full width on mobile, half on sm+ */}
                <div className="grid grid-cols-1 gap-3">
                  <div className="sm:col-span-2 md:col-span-1">
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                      FULL NAME <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) =>
                        handleFieldChange("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                    />
                  </div>
                  {/* Phone — full width on mobile (below name), full width on web (below name) */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                      PHONE <span className="text-destructive">*</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={phoneCountryCode}
                        onChange={(e) => setPhoneCountryCode(e.target.value)}
                        className="w-[95px] shrink-0 h-11 px-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all appearance-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {COUNTRY_DIAL_CODES[c.code]}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={address.phone}
                        onChange={(e) =>
                          handleFieldChange(
                            "phone",
                            e.target.value
                              .replace(/\D/g, "")
                              .slice(0, phoneCountryCode === "IN" ? 10 : 15),
                          )
                        }
                        placeholder={
                          phoneCountryCode === "IN"
                            ? "Enter 10-digit number"
                            : "Enter phone number"
                        }
                        maxLength={phoneCountryCode === "IN" ? 10 : 15}
                        inputMode="numeric"
                        autoComplete="tel-national"
                        className="flex-1 min-w-0 h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                      />
                    </div>
                  </div>
                </div>
                {/* Address Line 1 — full width */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    ADDRESS LINE 1 <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.addressLine1}
                    onChange={(e) =>
                      handleFieldChange("addressLine1", e.target.value)
                    }
                    placeholder="House / Flat / Building"
                    autoComplete="address-line1"
                    className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                  />
                </div>
                {/* Address Line 2 — full width */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    ADDRESS LINE 2
                  </label>
                  <input
                    type="text"
                    value={address.addressLine2 ?? ""}
                    onChange={(e) =>
                      handleFieldChange("addressLine2", e.target.value)
                    }
                    placeholder="Street / Locality (optional)"
                    autoComplete="address-line2"
                    className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                  />
                </div>
                {/* City and Pincode — 2 columns */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                      CITY <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) =>
                        handleFieldChange("city", e.target.value)
                      }
                      placeholder="Enter your city"
                      autoComplete="address-level2"
                      className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                      PINCODE <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.pincode}
                      onChange={(e) =>
                        handleFieldChange(
                          "pincode",
                          e.target.value
                            .replace(/\D/g, "")
                            .slice(0, address.country === "IN" ? 6 : 10),
                        )
                      }
                      placeholder={
                        address.country === "IN"
                          ? "6-digit pincode"
                          : "Postal code"
                      }
                      maxLength={address.country === "IN" ? 6 : 10}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                    />
                  </div>
                </div>
                {/* State — full width */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    STATE <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={address.state}
                    onChange={(e) => handleFieldChange("state", e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all appearance-none"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Country — full width */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    COUNTRY <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={address.country}
                    onChange={(e) =>
                      handleFieldChange("country", e.target.value)
                    }
                    className="w-full h-11 px-3 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all appearance-none"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Email — optional */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      EMAIL
                    </label>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                      Notify me
                    </span>
                  </div>
                  <input
                    type="email"
                    value={address.email ?? ""}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    placeholder="yourname@email.com"
                    inputMode="email"
                    autoComplete="email"
                    className="w-full h-11 px-3.5 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all"
                  />
                  <p className="text-[11px] text-muted-foreground mt-1">
                    For order confirmation & delivery updates
                  </p>
                </div>
              </motion.div>
            )}

            {/* ── Step 2: Review ───────────────────────────────────── */}
            {step === "review" && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-4 space-y-4"
              >
                {/* Shipping address card */}
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-brand" />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Deliver to
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{address.fullName}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {address.addressLine1}
                    {address.addressLine2 ? `, ${address.addressLine2}` : ""}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {address.city}, {address.state} — {address.pincode}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {address.phone}
                  </p>
                </div>

                {/* Items */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Items ({totalItems()})
                  </h4>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-3 p-2 rounded-lg border border-border bg-card"
                      >
                        <div className="relative w-14 h-14 rounded-md overflow-hidden bg-muted shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-1">
                            {item.product.name}
                          </p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-muted-foreground">
                              Qty: {item.quantity}
                            </span>
                            <span className="text-sm font-bold text-brand">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{formatPrice(sub)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span
                      className={
                        shippingCharge === 0
                          ? "text-green-600 font-medium"
                          : "font-medium"
                      }
                    >
                      {shippingCharge === 0
                        ? "FREE"
                        : formatPrice(shippingCharge)}
                    </span>
                  </div>
                  {shippingCharge > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Free shipping on orders above{" "}
                      {formatPrice(FREE_SHIPPING_THRESHOLD)}
                    </p>
                  )}
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-bold font-heading">Total</span>
                    <span className="text-lg font-bold font-heading text-brand">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
                    {error}
                  </div>
                )}
              </motion.div>
            )}

            {/* ── Step 3: Success ──────────────────────────────────── */}
            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 px-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.1,
                  }}
                  className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-950/30 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-heading font-bold mb-2">
                  Order Placed Successfully!
                </h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                  Thank you for shopping with Shopzova. You&apos;ll receive a
                  confirmation on your phone shortly.
                </p>
                <button
                  onClick={handleClose}
                  className="min-h-[44px] px-8 rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  Continue Shopping
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {step !== "success" && items.length > 0 && (
          <div className="border-t border-border p-4 space-y-3 bg-background">
            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-green-600" /> Secure
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-blue-400" />
                Delivered in{" "}
                <strong className="text-foreground font-semibold">
                  10–15 days
                </strong>
              </span>
              <span className="flex items-center gap-1">
                <RotateCcw className="w-3.5 h-3.5 text-amber-500" /> Easy
                Returns
              </span>
            </div>

            {step === "address" && (
              <button
                onClick={() => setStep("review")}
                disabled={!isAddressValid}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Package className="w-4 h-4" />
                Review Order
              </button>
            )}

            {step === "review" && (
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Pay {formatPrice(total)}
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
