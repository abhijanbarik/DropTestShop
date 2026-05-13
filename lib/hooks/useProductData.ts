"use client";

/**
 * useProductData — Client-Side Data Hooks
 *
 * ✅ USE THESE in: Client Components ("use client") — Header, HeroBanner,
 *    CategoryPills, SearchOverlay, etc.
 *
 * ❌ DO NOT USE in: Server Components — they can call lib/services/product-service.ts
 *    directly as async functions (e.g. `const products = await getProducts()`).
 *
 * WHY this split exists:
 *   Server Components are async functions — they can await service calls directly
 *   and benefit from React's streaming/suspense. Client Components cannot be async,
 *   so they use useEffect-based hooks to fetch after hydration.
 *
 * These hooks call the same lib/services/product-service.ts service functions
 * that Server Components use — the data source is identical, just the timing differs.
 */

import { useState, useEffect } from "react";
import {
  getCategories,
  getCategoryGroups,
  getBanners,
  searchProducts,
  getTrendingSearches,
  getRecentSearches,
} from "@/lib/services/product-service";
import type {
  Category,
  CategoryGroup,
  Banner,
  Product,
} from "@/types";

/**
 * Hook to load categories from the service layer.
 * Client components use this instead of importing mock-data directly.
 */
export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryGroups, setCategoryGroups] = useState<CategoryGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const [cats, groups] = await Promise.all([
        getCategories(),
        getCategoryGroups(),
      ]);
      if (mounted) {
        setCategories(cats);
        setCategoryGroups(groups);
        setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return { categories, categoryGroups, loading };
}

/**
 * Hook to load banners from the service layer.
 */
export function useBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const data = await getBanners();
      if (mounted) {
        setBanners(data);
        setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return { banners, loading };
}

/**
 * Hook to search products from the service layer.
 */
export function useProductSearch(query: string) {
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    let mounted = true;
    setLoading(true);

    const timeout = setTimeout(async () => {
      const data = await searchProducts(query);
      if (mounted) {
        setResults(data);
        setLoading(false);
      }
    }, 150); // Debounce 150ms

    return () => {
      mounted = false;
      clearTimeout(timeout);
    };
  }, [query]);

  return { results, loading };
}

/**
 * Hook to load search suggestions from the service layer.
 */
export function useSearchSuggestions() {
  const [trending, setTrending] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const [t, r] = await Promise.all([
        getTrendingSearches(),
        getRecentSearches(),
      ]);
      if (mounted) {
        setTrending(t);
        setRecent(r);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return { trending, recent };
}
