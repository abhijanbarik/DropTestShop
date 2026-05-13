import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProductGrid from "@/components/home/ProductGrid";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";
import { getProductsByCategory, getCategories, getCategoryGroups } from "@/lib/services/product-service";
import type { Metadata } from "next";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  const name = category?.name || "All Categories";

  return {
    title: `${name} — Shopzova`,
    description: `Browse our ${name.toLowerCase()} collection. Find the best deals on trending products.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categories = await getCategories();
  const categoryGroups = await getCategoryGroups();
  const category = categories.find((c) => c.slug === slug);
  const categoryName = category?.name || "All Categories";

  const { data: filteredProducts } = await getProductsByCategory(slug);

  // Find sibling categories in the same group for sub-category bar
  const parentGroup = categoryGroups.find((g) =>
    g.categories.includes(slug)
  );
  const siblingCategories = parentGroup
    ? categories.filter((c) => parentGroup.categories.includes(c.slug))
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium">{categoryName}</span>
      </nav>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold font-heading">
          {categoryName}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Sub-category bar (siblings in same group) */}
      {siblingCategories.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mb-6 pb-1">
          <Link
            href="/categories/all"
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border min-h-[40px] flex items-center ${
              slug === "all"
                ? "bg-brand text-brand-foreground border-brand"
                : "bg-card text-muted-foreground border-border hover:border-brand/30"
            }`}
          >
            All
          </Link>
          {siblingCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border min-h-[40px] flex items-center ${
                slug === cat.slug
                  ? "bg-brand text-brand-foreground border-brand"
                  : "bg-card text-muted-foreground border-border hover:border-brand/30"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}

      {/* All categories bar (when viewing "all") */}
      {slug === "all" && (
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mb-6 pb-1">
          <Link
            href="/categories/all"
            className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border min-h-[40px] flex items-center bg-brand text-brand-foreground border-brand"
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border min-h-[40px] flex items-center bg-card text-muted-foreground border-border hover:border-brand/30"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <Suspense fallback={<SkeletonGrid count={8} />}>
          <ProductGrid
            title={`${categoryName} Products`}
            products={filteredProducts}
            viewAllLink={`/categories/${slug}`}
          />
        </Suspense>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg font-heading font-semibold">
            No products found
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Check back soon for new arrivals in this category.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-brand text-brand-foreground text-sm font-semibold hover:opacity-90 transition-opacity mt-4"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </div>
  );
}
