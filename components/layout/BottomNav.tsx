"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingCart, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/useCartStore";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { useUIStore } from "@/stores/useUIStore";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/categories/all", label: "Categories", icon: LayoutGrid },
  { href: "#cart", label: "Cart", icon: ShoppingCart, isCart: true },
  { href: "/wishlist", label: "Wishlist", icon: Heart, isWishlist: true },
  { href: "/account", label: "Account", icon: User },
];

function NavButton({
  item,
  isActive,
  badgeCount,
  onCartClick,
}: {
  item: (typeof navItems)[number];
  isActive: boolean;
  badgeCount: number;
  onCartClick: () => void;
}) {
  const Icon = item.icon;

  const content = (
    <>
      <div className="relative">
        <Icon
          className={cn("w-5 h-5 transition-all", isActive && "stroke-[2.5]")}
        />
        {(item.isCart || item.isWishlist) && badgeCount > 0 && (
          <span
            className={cn(
              "absolute -top-1.5 -right-2 flex items-center justify-center w-4 h-4 text-[9px] font-bold rounded-full",
              item.isWishlist
                ? "bg-red-500 text-white"
                : "bg-brand text-brand-foreground"
            )}
          >
            {badgeCount > 9 ? "9+" : badgeCount}
          </span>
        )}
      </div>
      <span className="text-[10px] font-medium">{item.label}</span>
      {isActive && (
        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-brand rounded-full" />
      )}
    </>
  );

  const className = cn(
    "relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] rounded-xl transition-colors",
    isActive
      ? "text-brand"
      : "text-muted-foreground active:text-foreground"
  );

  if (item.isCart) {
    return (
      <button
        onClick={onCartClick}
        className={className}
        aria-label={item.label}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      href={item.href}
      className={className}
      aria-label={item.label}
      aria-current={isActive ? "page" : undefined}
    >
      {content}
    </Link>
  );
}

export default function BottomNav() {
  const pathname = usePathname();
  const totalCartItems = useCartStore((state) => state.totalItems());
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const openCart = useUIStore((state) => state.openCart);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-border/50 pb-[env(safe-area-inset-bottom)]"
      aria-label="Bottom navigation"
    >
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : !item.isCart && pathname.startsWith(item.href);

          const badgeCount = item.isCart
            ? totalCartItems
            : item.isWishlist
            ? wishlistCount
            : 0;

          return (
            <NavButton
              key={item.label}
              item={item}
              isActive={isActive}
              badgeCount={badgeCount}
              onCartClick={openCart}
            />
          );
        })}
      </div>
    </nav>
  );
}
