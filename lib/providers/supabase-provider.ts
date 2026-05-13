/**
 * SupabaseProvider — STUB
 *
 * Implement when Supabase is connected.
 * Uses @supabase/supabase-js to query the products table.
 *
 * Required env vars:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 */

import type { IProductProvider } from "./IProductProvider";
import type {
  Product,
  ProductFilters,
  PaginatedResult,
  Category,
  CategoryGroup,
  Banner,
} from "@/types";

export class SupabaseProvider implements IProductProvider {
  async getProducts(
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>> {
    // TODO: implement with Supabase client
    // const supabase = createClient(url, key);
    // let query = supabase.from('products').select('*', { count: 'exact' });
    // if (filters?.category) query = query.eq('category', filters.category);
    // if (filters?.priceRange) {
    //   query = query.gte('price', filters.priceRange[0])
    //                .lte('price', filters.priceRange[1]);
    // }
    // if (filters?.gender) query = query.eq('gender', filters.gender);
    // if (filters?.rating) query = query.gte('rating', filters.rating);
    // if (filters?.inStock) query = query.eq('in_stock', true);
    // if (filters?.sortBy === 'price-asc') query = query.order('price', { ascending: true });
    // const { data, count } = await query.range(start, end);
    throw new Error("SupabaseProvider not yet implemented — set NEXT_PUBLIC_DATA_PROVIDER=mock");
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getProductsByCategory(
    slug: string,
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getFeaturedProducts(): Promise<Product[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getTrendingProducts(): Promise<Product[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getNewArrivals(): Promise<Product[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async searchProducts(
    query: string,
    filters?: ProductFilters
  ): Promise<Product[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getRelatedProducts(
    productId: string,
    category: string
  ): Promise<Product[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getCategories(): Promise<Category[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getCategoryGroups(): Promise<CategoryGroup[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getBanners(): Promise<Banner[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getTrendingSearches(): Promise<string[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }

  async getRecentSearches(): Promise<string[]> {
    throw new Error("SupabaseProvider not yet implemented");
  }
}
