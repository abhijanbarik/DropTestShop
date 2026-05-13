"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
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

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, totalItems } =
    useCartStore();
  const { isCartOpen, closeCart, openCheckout } = useUIStore();
  const [confirmClear, setConfirmClear] = useState(false);

  // Reset confirm state after 3 seconds
  useEffect(() => {
    if (!confirmClear) return;
    const timer = setTimeout(() => setConfirmClear(false), 3000);
    return () => clearTimeout(timer);
  }, [confirmClear]);

  // Reset confirm state when drawer closes
  useEffect(() => {
    if (!isCartOpen) setConfirmClear(false);
  }, [isCartOpen]);

  const handleClearAll = () => {
    if (confirmClear) {
      clearCart();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={closeCart}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        {/* Header */}
        <SheetHeader className="px-4 py-3 border-b border-border">
          <SheetTitle className="text-lg font-heading font-semibold">
            Shopping Cart
            {totalItems() > 0 && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({totalItems()} items)
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-full gap-4 py-12"
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-20 h-20 flex items-center justify-center rounded-full bg-muted"
                >
                  <ShoppingCart className="w-10 h-10 text-muted-foreground" />
                </motion.div>
                <div className="text-center space-y-1">
                  <p className="text-lg font-heading font-semibold">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Looks like you haven&apos;t added anything yet.
                  </p>
                </div>
                <Link
                  href="/products"
                  onClick={closeCart}
                  className="mt-2 inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg bg-brand text-brand-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Start Shopping
                </Link>
              </motion.div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-3 p-2 rounded-lg bg-card border border-border"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-20 h-20 rounded-md overflow-hidden shrink-0 bg-muted">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-medium line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-sm font-bold text-brand mt-0.5">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-1.5 bg-muted rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-accent transition-colors"
                            aria-label={`Decrease quantity of ${item.product.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-semibold w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-accent transition-colors"
                            aria-label={`Increase quantity of ${item.product.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="flex items-center justify-center w-8 h-8 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                          aria-label={`Remove ${item.product.name} from cart`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer — single Clear All with confirm step */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-3 bg-background">
            <div className="flex items-center justify-between">
              <button
                onClick={handleClearAll}
                className="text-xs text-destructive underline underline-offset-2 hover:text-destructive/80 transition-colors"
                aria-label={
                  confirmClear ? "Confirm clear cart" : "Clear all items"
                }
              >
                {confirmClear ? "Confirm? Tap again" : "Clear All"}
              </button>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-lg font-bold font-heading">
                  {formatPrice(subtotal())}
                </span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Shipping & taxes calculated at checkout
            </p>
            <button
              onClick={openCheckout}
              className="w-full min-h-[48px] flex items-center justify-center rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
