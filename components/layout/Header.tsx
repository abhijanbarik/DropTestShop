"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ShoppingCart,
  Heart,
  UserCircle,
  Sun,
  Moon,
  Menu,
  X,
  Home,
  Package,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/useCartStore";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { useUIStore } from "@/stores/useUIStore";
import { useCategories } from "@/lib/hooks/useProductData";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/categories/all", label: "Categories", hasMegaMenu: true },
  { href: "/products", label: "New Arrivals" },
];

export default function Header() {
  const pathname = usePathname();
  const totalItems = useCartStore((state) => state.totalItems());
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const {
    openCart,
    openSearch,
    isDark,
    toggleTheme,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
  } = useUIStore();
  const { categories, categoryGroups } = useCategories();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="Shopzova Home"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand text-brand-foreground">
              <span className="text-sm font-bold font-heading">D</span>
            </div>
            <span className="text-base sm:text-lg font-bold font-heading tracking-tight">
              Shopzova
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasMegaMenu) {
                return (
                  <div key={link.href} className="relative group">
                    <Link
                      href={link.href}
                      className={cn(
                        "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                        isActive
                          ? "text-brand bg-brand/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>

                    {/* Mega Dropdown */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="w-[600px] bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl shadow-black/10 p-5">
                        <div className="grid grid-cols-2 gap-6">
                          {categoryGroups.map((group) => (
                            <div key={group.slug}>
                              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
                                {group.group}
                              </h4>
                              <ul className="space-y-1.5">
                                {group.categories.map((catSlug) => {
                                  const cat = categories.find(
                                    (c) => c.slug === catSlug
                                  );
                                  if (!cat) return null;
                                  return (
                                    <li key={cat.slug}>
                                      <Link
                                        href={`/categories/${cat.slug}`}
                                        className="block px-2.5 py-1.5 text-sm rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                      >
                                        {cat.name}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-border">
                          <Link
                            href="/categories/all"
                            className="text-xs font-semibold text-brand hover:underline underline-offset-4"
                          >
                            View All Categories →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "text-brand bg-brand/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-0.5">
            {/* Search */}
            <button
              onClick={openSearch}
              className="relative flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="hidden md:flex relative flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Wishlist — Desktop only */}
            <Link
              href="/wishlist"
              className="hidden md:flex relative items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4.5 h-4.5 text-[9px] font-bold bg-red-500 text-white rounded-full"
                >
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </motion.span>
              )}
            </Link>

            {/* Cart — Desktop only */}
            <button
              onClick={openCart}
              className="hidden md:flex relative items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label={`Shopping cart, ${totalItems} items`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4.5 h-4.5 text-[9px] font-bold bg-brand text-brand-foreground rounded-full"
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </motion.span>
              )}
            </button>

            {/* Account — Desktop only */}
            <Link
              href="/account"
              className="hidden md:flex relative items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Account"
            >
              <UserCircle className="w-5 h-5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={openMobileMenu}
              className="md:hidden relative flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <Sheet open={isMobileMenuOpen} onOpenChange={closeMobileMenu}>
        <SheetContent side="right" className="w-[320px] p-0 flex flex-col">
          <SheetHeader className="px-4 py-4 border-b border-border">
            <SheetTitle className="text-lg font-heading font-semibold">Menu</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto">
            {/* Quick Actions */}
            <div className="p-4 space-y-2">
              <button
                onClick={() => {
                  closeMobileMenu();
                  openCart();
                }}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="font-medium">Cart</span>
                </div>
                {totalItems > 0 && (
                  <span className="flex items-center justify-center w-6 h-6 text-xs font-bold bg-brand text-brand-foreground rounded-full">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>

              <Link
                href="/wishlist"
                onClick={closeMobileMenu}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Wishlist</span>
                </div>
                {wishlistCount > 0 && (
                  <span className="flex items-center justify-center w-6 h-6 text-xs font-bold bg-red-500 text-white rounded-full">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/account"
                onClick={closeMobileMenu}
                className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <UserCircle className="w-5 h-5" />
                <span className="font-medium">Account</span>
              </Link>
            </div>

            <Separator />

            {/* Navigation Links */}
            <nav className="p-4 space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                  pathname === "/"
                    ? "text-brand bg-brand/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <Home className="w-4 h-4" />
                Home
              </Link>

              <Link
                href="/categories/all"
                onClick={closeMobileMenu}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                  pathname.startsWith("/categories")
                    ? "text-brand bg-brand/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <Package className="w-4 h-4" />
                Categories
              </Link>

              <Link
                href="/products"
                onClick={closeMobileMenu}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                  pathname === "/products"
                    ? "text-brand bg-brand/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <Sparkles className="w-4 h-4" />
                New Arrivals
              </Link>
            </nav>

            <Separator />

            {/* Theme Toggle */}
            <div className="p-4">
              <button
                onClick={() => {
                  toggleTheme();
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                <span className="font-medium">
                  {isDark ? "Light Mode" : "Dark Mode"}
                </span>
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
