"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Illustration */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-muted"
        >
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="text-6xl font-bold font-heading text-brand">404</h1>
          <h2 className="text-xl font-semibold font-heading">
            Page Not Found
          </h2>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has
            been moved.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-opacity"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
