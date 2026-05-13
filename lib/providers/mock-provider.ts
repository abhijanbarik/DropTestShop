/**
 * MockProvider — Uses local mock-data.ts for development
 *
 * Implements IProductProvider using in-memory arrays.
 * This is the default provider during development.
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
import {
  products,
  categories,
  categoryGroups,
  banners,
  trendingSearches,
  recentSearches,
} from "@/lib/mock-data";

export class MockProvider implements IProductProvider {
  // ── Products ───────────────────────────────────────

  async getProducts(
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>> {
    let result = [...products];

    if (filters) {
      // Category
      if (filters.category) {
        result = result.filter((p) => p.category === filters.category);
      }

      // Category Group
      if (filters.categoryGroup) {
        result = result.filter(
          (p) => p.categoryGroup === filters.categoryGroup
        );
      }

      // Gender
      if (filters.gender) {
        result = result.filter(
          (p) => p.gender === filters.gender || p.gender === "unisex"
        );
      }

      // Price range
      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        result = result.filter((p) => p.price >= min && p.price <= max);
      }

      // Rating
      if (filters.rating) {
        result = result.filter((p) => p.rating >= filters.rating!);
      }

      // Colors
      if (filters.colors && filters.colors.length > 0) {
        const filterColors = filters.colors.map((c) => c.toLowerCase());
        result = result.filter(
          (p) =>
            p.colors &&
            p.colors.some((c) => filterColors.includes(c.name.toLowerCase()))
        );
      }

      // In Stock
      if (filters.inStock !== undefined) {
        result = result.filter((p) => p.inStock === filters.inStock);
      }

      // Text search
      if (filters.query) {
        const q = filters.query.toLowerCase();
        result = result.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      // Sort
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case "price-asc":
            result.sort((a, b) => a.price - b.price);
            break;
          case "price-desc":
            result.sort((a, b) => b.price - a.price);
            break;
          case "rating":
            result.sort((a, b) => b.rating - a.rating);
            break;
          case "newest":
            result.sort((a, b) => Number(b.id) - Number(a.id));
            break;
          case "discount":
            result.sort((a, b) => b.discount - a.discount);
            break;
        }
      }
    }

    // Pagination
    const page = filters?.page ?? 1;
    const limit = filters?.limit ?? result.length;
    const total = result.length;
    const start = (page - 1) * limit;
    const data = result.slice(start, start + limit);

    return {
      data,
      total,
      page,
      limit,
      hasMore: start + limit < total,
    };
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    return products.find((p) => p.slug === slug) ?? null;
  }

  async getProductsByCategory(
    slug: string,
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>> {
    return this.getProducts({ ...filters, category: slug === "all" ? undefined : slug });
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return products.filter((p) => p.badge === "Hot" || p.rating >= 4.3);
  }

  async getTrendingProducts(): Promise<Product[]> {
    return products.filter((p) => p.badge === "Hot" || p.rating >= 4.3);
  }

  async getNewArrivals(): Promise<Product[]> {
    return products.filter((p) => p.badge === "New");
  }

  async searchProducts(
    query: string,
    filters?: ProductFilters
  ): Promise<Product[]> {
    const { data } = await this.getProducts({ ...filters, query });
    return data;
  }

  async getRelatedProducts(
    productId: string,
    category: string
  ): Promise<Product[]> {
    return products
      .filter((p) => p.category === category && p.id !== productId)
      .slice(0, 4);
  }

  // ── Categories ─────────────────────────────────────

  async getCategories(): Promise<Category[]> {
    return [...categories];
  }

  async getCategoryGroups(): Promise<CategoryGroup[]> {
    return [...categoryGroups];
  }

  // ── Banners ────────────────────────────────────────

  async getBanners(): Promise<Banner[]> {
    return [...banners];
  }

  // ── Search ─────────────────────────────────────────

  async getTrendingSearches(): Promise<string[]> {
    return [...trendingSearches];
  }

  async getRecentSearches(): Promise<string[]> {
    return [...recentSearches];
  }
}
