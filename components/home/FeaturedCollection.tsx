"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FeaturedCollection() {
  return (
    <section aria-label="Featured collection">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative overflow-hidden rounded-2xl mx-4 md:mx-0 group"
      >
        {/* Background Image */}
        <div className="relative aspect-[2/1] md:aspect-[3/1]">
          <Image
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80&auto=format&fit=crop"
            alt="Premium collection showcase"
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 lg:px-16">
            <div className="max-w-md space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand">
                Curated for You
              </span>
              <h2 className="text-xl md:text-3xl lg:text-4xl font-bold font-heading text-white leading-tight">
                Premium Collection
              </h2>
              <p className="text-sm md:text-base text-white/75 max-w-sm">
                Handpicked essentials from top-rated sellers. Quality
                guaranteed, style delivered.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl bg-white/10 backdrop-blur-sm text-white text-sm font-semibold border border-white/20 hover:bg-white/20 transition-all mt-1 group/btn"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
