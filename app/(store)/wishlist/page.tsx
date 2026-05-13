"use client";

import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "@/components/product/ProductCard";
import { useWishlistStore } from "@/stores/useWishlistStore";

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold font-heading">
          My Wishlist
          {items.length > 0 && (
            <span className="ml-2 text-lg font-normal text-muted-foreground">
              ({items.length} item{items.length !== 1 ? "s" : ""})
            </span>
          )}
        </h1>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {items.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 gap-4"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 flex items-center justify-center rounded-full bg-muted"
          >
            <Heart className="w-10 h-10 text-muted-foreground" />
          </motion.div>
          <div className="text-center space-y-1">
            <p className="text-lg font-heading font-semibold">
              Your wishlist is empty
            </p>
            <p className="text-sm text-muted-foreground">
              Tap the heart icon on products you love to save them here.
            </p>
          </div>
          <Link
            href="/products"
            className="mt-2 inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-opacity"
          >
            Explore Products
          </Link>
        </motion.div>
      )}
    </div>
  );
}
