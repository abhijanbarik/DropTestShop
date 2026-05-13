"use client";

import { useState } from "react";
import {
  Headphones,
  Shirt,
  Lamp,
  Sparkles,
  Dumbbell,
  Gem,
  ChefHat,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCategories } from "@/lib/hooks/useProductData";

const iconMap: Record<string, React.ElementType> = {
  Headphones,
  Shirt,
  Lamp,
  Sparkles,
  Dumbbell,
  Gem,
  ChefHat,
};

export default function CategoryPills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { categories } = useCategories();

  return (
    <section className="w-full" aria-label="Product categories">
      <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-hide px-4 md:px-0 py-1">
        {/* All pill */}
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 min-h-[44px] border",
            activeCategory === null
              ? "bg-brand text-brand-foreground border-brand shadow-md shadow-brand/20"
              : "bg-card text-muted-foreground border-border hover:border-brand/30 hover:text-foreground"
          )}
        >
          All
        </button>

        {categories.map((category) => {
          const Icon = iconMap[category.icon] || Sparkles;
          const isActive = activeCategory === category.slug;

          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.slug)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 min-h-[44px] border",
                isActive
                  ? "bg-brand text-brand-foreground border-brand shadow-md shadow-brand/20"
                  : "bg-card text-muted-foreground border-border hover:border-brand/30 hover:text-foreground"
              )}
              aria-pressed={isActive}
            >
              <Icon className="w-4 h-4" />
              {category.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
