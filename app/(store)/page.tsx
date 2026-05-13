import { Suspense } from "react";
import HeroBanner from "@/components/home/HeroBanner";
import CategoryPills from "@/components/home/CategoryPills";
import ProductGrid from "@/components/home/ProductGrid";
import FlashSaleBanner from "@/components/home/FlashSaleBanner";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";
import { getTrendingProducts, getNewArrivals, getProducts } from "@/lib/services/product-service";

export default async function HomePage() {
  const trendingProducts = await getTrendingProducts();
  const newArrivals = await getNewArrivals();
  const { data: allProducts } = await getProducts({ limit: 8 });

  return (
    <div className="space-y-8 md:space-y-12">
      {/* Section A — Hero Carousel */}
      <section>
        <HeroBanner />
      </section>

      {/* Section B — Category Pills */}
      <section className="max-w-7xl mx-auto">
        <CategoryPills />
      </section>

      {/* Section C — Trending Products */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <Suspense fallback={<SkeletonGrid count={8} />}>
          <ProductGrid
            title="Trending Now 🔥"
            products={trendingProducts.length >= 8 ? trendingProducts.slice(0, 8) : allProducts.slice(0, 8)}
          />
        </Suspense>
      </section>

      {/* Section D — Flash Sale Banner */}
      <section className="max-w-7xl mx-auto">
        <FlashSaleBanner />
      </section>

      {/* Section E — New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <Suspense fallback={<SkeletonGrid count={4} />}>
          <ProductGrid
            title="New Arrivals ✨"
            products={newArrivals.length >= 4 ? newArrivals : allProducts.slice(4, 8)}
          />
        </Suspense>
      </section>

      {/* Section F — Featured Collection */}
      <section className="max-w-7xl mx-auto mb-8">
        <FeaturedCollection />
      </section>
    </div>
  );
}
