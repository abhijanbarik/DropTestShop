"use client";

import { useState, useEffect } from "react";
import {
  SlidersHorizontal,
  Star,
  RotateCcw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import type { ProductFilters } from "@/types";

interface FilterPanelProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  totalResults: number;
  showDesktop?: boolean;
  showMobileButton?: boolean;
}

const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Red", hex: "#EF4444" },
  { name: "Blue", hex: "#3B82F6" },
  { name: "Green", hex: "#22C55E" },
  { name: "Yellow", hex: "#EAB308" },
  { name: "Pink", hex: "#EC4899" },
  { name: "Navy", hex: "#1E3A5F" },
  { name: "Brown", hex: "#92400E" },
  { name: "Purple", hex: "#A855F7" },
];

const SORT_OPTIONS: { label: string; value: ProductFilters["sortBy"] | undefined }[] = [
  { label: "Relevance", value: undefined },
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
  { label: "Newest", value: "newest" },
  { label: "Biggest Discount", value: "discount" },
];

function FilterContent({
  filters,
  onFiltersChange,
  totalResults,
  onClose,
}: FilterPanelProps & { onClose?: () => void }) {
  const [localFilters, setLocalFilters] = useState<ProductFilters>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const activeFilterCount = [
    localFilters.gender,
    localFilters.priceRange &&
      (localFilters.priceRange[0] > 0 || localFilters.priceRange[1] < 5000),
    localFilters.rating && localFilters.rating > 0,
    localFilters.colors && localFilters.colors.length > 0,
    localFilters.sortBy,
  ].filter(Boolean).length;

  const handleApply = () => {
    onFiltersChange(localFilters);
    onClose?.();
  };

  const handleReset = () => {
    const resetFilters: ProductFilters = { category: filters.category };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
    onClose?.();
  };

  const toggleColor = (color: string) => {
    const current = localFilters.colors ?? [];
    const newFilters = {
      ...localFilters,
      colors: current.includes(color)
        ? current.filter((c) => c !== color)
        : [...current, color],
    };
    setLocalFilters(newFilters);
    // Apply immediately on desktop (no onClose = desktop sidebar)
    if (!onClose) {
      onFiltersChange(newFilters);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-6 p-4">
        {/* Gender */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Gender
          </h4>
          <div className="flex flex-wrap gap-2">
            {(["male", "female", "unisex", "kids"] as const).map((g) => (
              <button
                key={g}
                onClick={() => {
                  const newFilters = {
                    ...localFilters,
                    gender: localFilters.gender === g ? undefined : g,
                  };
                  setLocalFilters(newFilters);
                  if (!onClose) onFiltersChange(newFilters);
                }}
                className={cn(
                  "px-3.5 py-2 rounded-full text-sm font-medium border transition-all min-h-[40px]",
                  localFilters.gender === g
                    ? "bg-brand text-brand-foreground border-brand"
                    : "bg-card text-muted-foreground border-border hover:border-brand/30"
                )}
              >
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Price Range
          </h4>
          <div className="px-1">
            <Slider
              value={localFilters.priceRange ?? [0, 5000]}
              onValueChange={(val) => {
                const values = Array.isArray(val) ? val : [val, val];
                const newFilters: ProductFilters = {
                  ...localFilters,
                  priceRange: [values[0], values[1]],
                };
                setLocalFilters(newFilters);
                if (!onClose) onFiltersChange(newFilters);
              }}
              min={0}
              max={5000}
              step={100}
              className="mb-2"
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatPrice(localFilters.priceRange?.[0] ?? 0)}</span>
              <span>{formatPrice(localFilters.priceRange?.[1] ?? 5000)}</span>
            </div>
          </div>
        </div>

        {/* Min Rating */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Minimum Rating
          </h4>
          <div className="flex gap-2">
            {[4, 3, 2, 1].map((r) => (
              <button
                key={r}
                onClick={() => {
                  const newFilters = {
                    ...localFilters,
                    rating: localFilters.rating === r ? undefined : r,
                  };
                  setLocalFilters(newFilters);
                  if (!onClose) onFiltersChange(newFilters);
                }}
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg border text-sm font-medium transition-all min-h-[40px]",
                  localFilters.rating === r
                    ? "bg-amber-50 dark:bg-amber-950/30 border-amber-400 text-amber-700 dark:text-amber-300"
                    : "bg-card border-border text-muted-foreground hover:border-amber-300"
                )}
                aria-label={`${r} stars and above`}
              >
                <Star
                  className={cn(
                    "w-3.5 h-3.5",
                    localFilters.rating === r
                      ? "fill-amber-400 text-amber-400"
                      : "text-muted-foreground/40"
                  )}
                />
                {r}+
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Colours
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {COLORS.map((color) => {
              const isSelected = localFilters.colors?.includes(color.name);
              return (
                <button
                  key={color.name}
                  onClick={() => toggleColor(color.name)}
                  className={cn(
                    "w-9 h-9 rounded-full border-2 transition-all duration-200 relative",
                    isSelected
                      ? "border-brand scale-110 ring-2 ring-brand/30"
                      : "border-border hover:border-foreground/30"
                  )}
                  style={{ backgroundColor: color.hex }}
                  aria-label={color.name}
                  aria-pressed={isSelected}
                  title={color.name}
                >
                  {isSelected && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span
                        className={cn(
                          "w-3 h-3 rounded-full",
                          color.name === "White" || color.name === "Yellow"
                            ? "bg-black/60"
                            : "bg-white/80"
                        )}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Sort By
          </h4>
          <div className="space-y-1.5">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => {
                  const newFilters = { ...localFilters, sortBy: opt.value };
                  setLocalFilters(newFilters);
                  if (!onClose) onFiltersChange(newFilters);
                }}
                className={cn(
                  "block w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all",
                  localFilters.sortBy === opt.value
                    ? "bg-brand/10 text-brand font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border-t border-border p-4 space-y-2 bg-background">
        <button
          onClick={handleApply}
          className="w-full min-h-[48px] rounded-xl bg-brand text-brand-foreground text-sm font-bold hover:opacity-90 transition-opacity active:scale-[0.98] md:hidden"
        >
          Apply Filters
          {activeFilterCount > 0 && ` (${activeFilterCount})`}
        </button>
        <button
          onClick={handleReset}
          className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors md:hidden"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All
        </button>
      </div>
    </div>
  );
}

export default function FilterPanel({
  filters,
  onFiltersChange,
  totalResults,
  showDesktop = false,
  showMobileButton = false,
}: FilterPanelProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeFilterCount = [
    filters.gender,
    filters.priceRange &&
      (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000),
    filters.rating && filters.rating > 0,
    filters.colors && filters.colors.length > 0,
    filters.sortBy,
  ].filter(Boolean).length;

  return (
    <>
      {/* Desktop Sidebar */}
      {showDesktop && (
        <aside className="w-[260px] shrink-0 sticky top-[72px] self-start max-h-[calc(100vh-80px)] overflow-hidden bg-card border border-border rounded-xl">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <h3 className="text-sm font-bold font-heading flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </h3>
            <button
              onClick={() => onFiltersChange({ category: filters.category })}
              className="text-xs text-muted-foreground hover:text-destructive transition-colors"
            >
              Reset All
            </button>
          </div>
          <FilterContent
            filters={filters}
            onFiltersChange={onFiltersChange}
            totalResults={totalResults}
          />
        </aside>
      )}

      {/* Mobile: Filter trigger button */}
      {showMobileButton && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMobileOpen(true)}
          className="gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge className="ml-1 h-5 w-5 p-0 text-xs">{activeFilterCount}</Badge>
          )}
        </Button>
      )}

      {/* Mobile Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[320px] p-0 flex flex-col">
          <SheetHeader className="px-4 py-3 border-b border-border">
            <SheetTitle className="text-lg font-heading font-semibold flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </SheetTitle>
          </SheetHeader>
          <FilterContent
            filters={filters}
            onFiltersChange={onFiltersChange}
            totalResults={totalResults}
            onClose={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
