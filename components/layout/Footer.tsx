"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "New Arrivals" },
  { href: "/categories/all", label: "Categories" },
  { href: "/contact", label: "Contact Us" },
];

const legalLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
];

// Hide footer on pages with floating CTAs
const hiddenPaths = ["/wishlist"];

export default function Footer() {
  const pathname = usePathname();

  // Hide on product detail pages and specified paths
  if (pathname.match(/^\/products\/[^/]+$/) || hiddenPaths.includes(pathname)) {
    return null;
  }

  return (
    <footer className="border-t border-border bg-muted/30 mb-16 md:mb-0">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand text-brand-foreground">
                <span className="text-sm font-bold font-heading">D</span>
              </div>
              <span className="text-lg font-bold font-heading tracking-tight">
                Shopzova
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your one-stop shop for premium products at unbeatable prices.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-brand hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Legal Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-brand hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <Separator className="my-8" />
        <p className="text-xs text-muted-foreground text-center">
          © 2026 Shopzova · All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
