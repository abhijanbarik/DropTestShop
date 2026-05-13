"use client";

import { useState } from "react";
import { Share2, Copy, Check, MessageCircle, X as XIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";

interface ShareButtonProps {
  product: Product;
}

export default function ShareButton({ product }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const productUrl = `${baseUrl}/products/${product.slug}`;
  const shareText = `Check out ${product.name} on Shopzova!`;

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `₹${product.price} — ${product.discount}% OFF | Shopzova`,
          url: productUrl,
        });
      } catch {
        // User cancelled or not supported — open popover fallback
        setIsOpen(true);
      }
    } else {
      setIsOpen(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(productUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = productUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareLinks = [
    {
      label: "WhatsApp",
      icon: MessageCircle,
      href: `https://wa.me/?text=${encodeURIComponent(shareText + " " + productUrl)}`,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950/30",
    },
    {
      label: "Twitter / X",
      icon: XIcon,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(productUrl)}&text=${encodeURIComponent(product.name + " — ₹" + product.price)}`,
      color: "text-foreground",
      bgColor: "bg-muted",
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={handleNativeShare}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm hover:bg-white dark:hover:bg-black/60 transition-all"
        aria-label="Share product"
      >
        <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-300" />
      </button>

      {/* Share Popover */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -8 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 z-50 w-56 bg-card border border-border rounded-xl shadow-xl shadow-black/10 p-3 space-y-2"
            >
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Share via
              </p>

              {shareLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${link.bgColor} ${link.color} hover:opacity-80 transition-opacity`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </a>
              ))}

              <button
                onClick={handleCopy}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-muted text-foreground hover:opacity-80 transition-opacity w-full"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-500" />
                    Copied! ✓
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Link
                  </>
                )}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
