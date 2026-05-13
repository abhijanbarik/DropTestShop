"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/useCartStore";
import { useWishlistStore } from "@/stores/useWishlistStore";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const qty = useCartStore(
    (state) =>
      state.items.find((i) => i.product.id === product.id)?.quantity ?? 0
  );

  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = useWishlistStore((state) =>
    state.isWishlisted(product.id)
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex flex-col bg-card rounded-xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Clickable card wrapper — navigates to product detail */}
      <Link
        href={`/products/${product.slug}`}
        className="flex flex-col flex-1"
        aria-label={`View ${product.name}`}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={cn(
                "absolute top-2 left-2 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full",
                product.badge === "Hot" && "bg-orange-500 text-white",
                product.badge === "New" && "bg-emerald-500 text-white",
                product.badge === "Sale" && "bg-red-500 text-white"
              )}
            >
              {product.badge}
            </span>
          )}

          {/* Wishlist Button — stopPropagation prevents Link navigation */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm transition-all hover:bg-white dark:hover:bg-black/60 hover:scale-110"
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
          >
            <motion.div
              key={isWishlisted ? "filled" : "outline"}
              animate={isWishlisted ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={cn(
                  "w-4 h-4 transition-colors",
                  isWishlisted
                    ? "fill-red-500 text-red-500"
                    : "text-gray-600 dark:text-gray-300"
                )}
              />
            </motion.div>
          </button>

          {/* Discount Badge */}
          {product.discount >= 40 && (
            <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-red-500/90 text-white text-[10px] font-bold rounded-md">
              {product.discount}% OFF
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col flex-1 p-3 gap-1.5">
          {/* Category */}
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {product.category}
          </span>

          {/* Name */}
          <h3 className="text-sm font-medium leading-tight line-clamp-1 text-card-foreground">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-medium text-card-foreground">
              {product.rating}
            </span>
            <span className="text-[10px] text-muted-foreground">
              ({product.reviewCount.toLocaleString("en-IN")})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-auto">
            <span className="text-base font-bold text-brand">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          </div>
        </div>
      </Link>

      {/* Add to Cart / Qty Stepper — outside the Link to prevent navigation */}
      <div className="px-3 pb-3">
        <AnimatePresence mode="wait">
          {qty === 0 ? (
            <motion.button
              key="add-btn"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem(product);
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-lg text-sm font-semibold bg-brand text-brand-foreground hover:opacity-90 active:scale-[0.97] transition-all duration-200"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </motion.button>
          ) : (
            <motion.div
              key="stepper"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="w-full min-h-[44px] flex items-center justify-between rounded-lg border-2 border-brand overflow-hidden"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  updateQuantity(product.id, qty - 1);
                }}
                className="flex items-center justify-center w-12 h-[42px] text-brand hover:bg-brand/10 transition-colors"
                aria-label={`Decrease quantity of ${product.name}`}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-brand tabular-nums">
                {qty}
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addItem(product);
                }}
                className="flex items-center justify-center w-12 h-[42px] text-brand hover:bg-brand/10 transition-colors"
                aria-label={`Increase quantity of ${product.name}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
