/**
 * IProductProvider — The Contract All Backends Must Follow
 *
 * Every data source (mock, Supabase, CJdropshipping, BaapStore)
 * must implement this interface — no exceptions.
 */

import type {
  Product,
  ProductFilters,
  PaginatedResult,
  Category,
  CategoryGroup,
  Banner,
} from "@/types";

export interface IProductProvider {
  // ── Products ───────────────────────────────────────
  getProducts(filters?: ProductFilters): Promise<PaginatedResult<Product>>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getProductsByCategory(
    slug: string,
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>>;
  getFeaturedProducts(): Promise<Product[]>;
  getTrendingProducts(): Promise<Product[]>;
  getNewArrivals(): Promise<Product[]>;
  searchProducts(query: string, filters?: ProductFilters): Promise<Product[]>;
  getRelatedProducts(productId: string, category: string): Promise<Product[]>;

  // ── Categories ─────────────────────────────────────
  getCategories(): Promise<Category[]>;
  getCategoryGroups(): Promise<CategoryGroup[]>;

  // ── Banners ────────────────────────────────────────
  getBanners(): Promise<Banner[]>;

  // ── Search ─────────────────────────────────────────
  getTrendingSearches(): Promise<string[]>;
  getRecentSearches(): Promise<string[]>;
}
