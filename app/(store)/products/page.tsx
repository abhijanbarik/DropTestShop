"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import FilterPanel from "@/components/product/FilterPanel";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal } from "lucide-react";
import { getProducts } from "@/lib/services/product-service";
import type { Product, ProductFilters } from "@/types";

function parseFiltersFromParams(
  searchParams: URLSearchParams
): ProductFilters {
  const filters: ProductFilters = {};

  const gender = searchParams.get("gender") as ProductFilters["gender"];
  if (gender) filters.gender = gender;

  const priceMin = searchParams.get("priceMin");
  const priceMax = searchParams.get("priceMax");
  if (priceMin || priceMax) {
    filters.priceRange = [
      priceMin ? Number(priceMin) : 0,
      priceMax ? Number(priceMax) : 5000,
    ];
  }

  const rating = searchParams.get("rating");
  if (rating) filters.rating = Number(rating);

  const colors = searchParams.get("colors");
  if (colors) filters.colors = colors.split(",");

  const sort = searchParams.get("sort") as ProductFilters["sortBy"];
  if (sort) filters.sortBy = sort;

  const category = searchParams.get("category");
  if (category) filters.category = category;

  return filters;
}

function filtersToParams(filters: ProductFilters): string {
  const params = new URLSearchParams();
  if (filters.gender) params.set("gender", filters.gender);
  if (filters.priceRange) {
    if (filters.priceRange[0] > 0) params.set("priceMin", String(filters.priceRange[0]));
    if (filters.priceRange[1] < 5000) params.set("priceMax", String(filters.priceRange[1]));
  }
  if (filters.rating) params.set("rating", String(filters.rating));
  if (filters.colors && filters.colors.length > 0) params.set("colors", filters.colors.join(","));
  if (filters.sortBy) params.set("sort", filters.sortBy);
  if (filters.category) params.set("category", filters.category);
  return params.toString();
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<ProductFilters>(() =>
    parseFiltersFromParams(searchParams)
  );
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async (f: ProductFilters) => {
    setLoading(true);
    const result = await getProducts(f);
    setProducts(result.data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts(filters);
  }, [filters, fetchProducts]);

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
    const qs = filtersToParams(newFilters);
    router.replace(`/products${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  return (
    <div className="px-4 md:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold font-heading">
          All Products
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {products.length} products available
        </p>
      </div>

      {/* Mobile filter bar — sits above the product grid, below the page heading */}
      <div className="flex items-center justify-between mb-4 md:hidden">
        <span className="text-sm text-muted-foreground">
          {products.length} products
        </span>
        <FilterPanel
          filters={filters}
          onFiltersChange={handleFiltersChange}
          totalResults={products.length}
          showMobileButton={true}
        />
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar — desktop only */}
        <aside className="hidden md:block w-60 shrink-0">
          <FilterPanel
            filters={filters}
            onFiltersChange={handleFiltersChange}
            totalResults={products.length}
            showDesktop={true}
          />
        </aside>

        {/* Product grid — always full width on mobile */}
        <main className="flex-1 min-w-0">
          {loading ? (
            <SkeletonGrid count={8} />
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg font-heading font-semibold">
                No products match your filters
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Try adjusting your filters or browse all products.
              </p>
              <button
                onClick={() => handleFiltersChange({})}
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-brand text-brand-foreground text-sm font-semibold hover:opacity-90 transition-opacity mt-4"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold font-heading">
              All Products
            </h1>
          </div>
          <SkeletonGrid count={12} />
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
