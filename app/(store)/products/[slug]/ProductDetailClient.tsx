"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/useCartStore";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { useUIStore } from "@/stores/useUIStore";
import ProductImageGallery from "@/components/product/ProductImageGallery";
import SizeSelector from "@/components/product/SizeSelector";
import ShareButton from "@/components/product/ShareButton";
import ProductCard from "@/components/product/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = useWishlistStore((state) =>
    state.isWishlisted(product.id)
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    openCart();
  };

  const galleryImages = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-8">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4 md:mb-6"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href="/products"
          className="hover:text-foreground transition-colors"
        >
          Products
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium truncate max-w-[200px]">
          {product.name}
        </span>
      </nav>

      <div className="grid md:grid-cols-2 gap-6 md:gap-10">
        {/* Product Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <ProductImageGallery
            images={galleryImages}
            productName={product.name}
            badge={product.badge}
          />

          {/* Wishlist + Share buttons overlay */}
          <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
            <button
              onClick={() => toggleWishlist(product)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm hover:bg-white dark:hover:bg-black/60 transition-all"
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
            >
              <Heart
                className={cn(
                  "w-5 h-5 transition-colors",
                  isWishlisted
                    ? "fill-red-500 text-red-500"
                    : "text-gray-600 dark:text-gray-300"
                )}
              />
            </button>
            <ShareButton product={product} />
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            {product.category}
          </span>

          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold font-heading mt-2 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    "w-4 h-4",
                    star <= Math.floor(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : star <= product.rating
                      ? "fill-amber-400/50 text-amber-400"
                      : "text-muted-foreground/30"
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviewCount.toLocaleString("en-IN")} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl md:text-3xl font-bold text-brand">
              {formatPrice(product.price)}
            </span>
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="px-2.5 py-1 text-xs font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg">
              {product.discount}% OFF
            </span>
          </div>

          <p className="text-sm text-muted-foreground mt-1">
            Inclusive of all taxes
          </p>

          {/* Description */}
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector (Fix 6) */}
          {product.sizes &&
            product.sizeType &&
            product.sizeType !== "none" && (
              <div className="mt-6">
                <SizeSelector
                  sizes={product.sizes}
                  sizeType={product.sizeType}
                  selectedSize={selectedSize}
                  onSizeSelect={setSelectedSize}
                />
              </div>
            )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mt-6">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center gap-1.5 bg-muted rounded-xl border border-border">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex items-center justify-center w-10 h-10 rounded-l-xl hover:bg-accent transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex items-center justify-center w-10 h-10 rounded-r-xl hover:bg-accent transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons — Fix 5: Add to Cart + Buy Now */}
          <div className="flex flex-col gap-3 mt-6">
            <button
              onClick={handleAddToCart}
              className={cn(
                "w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-300",
                isAdded
                  ? "bg-emerald-500 text-white"
                  : "bg-brand text-brand-foreground hover:opacity-90 active:scale-[0.98]"
              )}
            >
              <ShoppingCart className="w-5 h-5" />
              {isAdded ? "Added to Cart ✓" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl text-sm font-bold bg-amber-500 hover:bg-amber-600 text-white transition-all duration-300 active:scale-[0.98]"
            >
              <Zap className="w-5 h-5" />
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-border">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <Truck className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Free Delivery
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Secure Payment
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <RotateCcw className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Easy Returns
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12 md:mt-16">
          <h2 className="text-lg md:text-xl font-bold font-heading mb-4">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
