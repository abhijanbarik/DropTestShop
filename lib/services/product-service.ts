/**
 * Product Service — The Only Interface Components Touch
 *
 * ⚠️  SERVER-ONLY — this file must never be imported from client components.
 *     Client components must use hooks from lib/hooks/useProductData.ts instead.
 *
 * Components import ONLY from this file.
 * This file delegates to the active provider based on DATA_PROVIDER env var.
 *
 * To switch data source for the entire app:
 *   1. Set DATA_PROVIDER in .env.local (server-only — no NEXT_PUBLIC_ prefix)
 *   2. Implement the provider in lib/providers/
 *   3. Zero component changes needed.
 */

import type { IProductProvider } from "@/lib/providers/IProductProvider";
import type {
  Product,
  ProductFilters,
  PaginatedResult,
  Category,
  CategoryGroup,
  Banner,
} from "@/types";

// ─── PROVIDER SWITCH ─────────────────────────────────────────────────────────
// Change this ONE server-only env var to switch data source for the entire app.
// ❌ Do NOT add NEXT_PUBLIC_ prefix — this keeps CJ credentials off the browser bundle.
type DataProvider = "mock" | "supabase" | "cjdropshipping";
const DATA_PROVIDER = (process.env.DATA_PROVIDER ?? "mock") as DataProvider;

// ─── PROVIDER LOADER ─────────────────────────────────────────────────────────
let cachedProvider: IProductProvider | null = null;

async function getProvider(): Promise<IProductProvider> {
  if (cachedProvider) return cachedProvider;

  switch (DATA_PROVIDER) {
    case "supabase": {
      const { SupabaseProvider } = await import(
        "@/lib/providers/supabase-provider"
      );
      cachedProvider = new SupabaseProvider();
      break;
    }
    case "cjdropshipping": {
      const { CJDropshippingProvider } = await import(
        "@/lib/providers/cj-provider"
      );
      cachedProvider = new CJDropshippingProvider();
      break;
    }
    case "mock":
    default: {
      const { MockProvider } = await import("@/lib/providers/mock-provider");
      cachedProvider = new MockProvider();
      break;
    }
  }

  return cachedProvider;
}

// ─── SERVICE FUNCTIONS ───────────────────────────────────────────────────────
// These are the only functions components should call.

export async function getProducts(
  filters?: ProductFilters
): Promise<PaginatedResult<Product>> {
  const provider = await getProvider();
  return provider.getProducts(filters);
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const provider = await getProvider();
  return provider.getProductBySlug(slug);
}

export async function getProductsByCategory(
  categorySlug: string,
  filters?: ProductFilters
): Promise<PaginatedResult<Product>> {
  const provider = await getProvider();
  return provider.getProductsByCategory(categorySlug, filters);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const provider = await getProvider();
  return provider.getFeaturedProducts();
}

export async function getTrendingProducts(): Promise<Product[]> {
  const provider = await getProvider();
  return provider.getTrendingProducts();
}

export async function getNewArrivals(): Promise<Product[]> {
  const provider = await getProvider();
  return provider.getNewArrivals();
}

export async function getCategories(): Promise<Category[]> {
  const provider = await getProvider();
  return provider.getCategories();
}

export async function getCategoryGroups(): Promise<CategoryGroup[]> {
  const provider = await getProvider();
  return provider.getCategoryGroups();
}

export async function getBanners(): Promise<Banner[]> {
  const provider = await getProvider();
  return provider.getBanners();
}

export async function searchProducts(
  query: string,
  filters?: ProductFilters
): Promise<Product[]> {
  const provider = await getProvider();
  return provider.searchProducts(query, filters);
}

export async function getRelatedProducts(
  productId: string,
  category: string
): Promise<Product[]> {
  const provider = await getProvider();
  return provider.getRelatedProducts(productId, category);
}

export async function getTrendingSearches(): Promise<string[]> {
  const provider = await getProvider();
  return provider.getTrendingSearches();
}

export async function getRecentSearches(): Promise<string[]> {
  const provider = await getProvider();
  return provider.getRecentSearches();
}
