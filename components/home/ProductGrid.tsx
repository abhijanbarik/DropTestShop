import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";
import ProductCard from "@/components/product/ProductCard";
import ProductGridClient from "./ProductGridClient";

interface ProductGridProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

export default function ProductGrid({
  title,
  products,
  viewAllLink = "/products",
}: ProductGridProps) {
  return (
    <section aria-label={title}>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl font-bold font-heading">{title}</h2>
        <Link
          href={viewAllLink}
          className="flex items-center gap-1 text-sm font-medium text-brand hover:underline transition-colors"
        >
          View All
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Product Grid with Client Animation Wrapper */}
      <ProductGridClient>
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </ProductGridClient>
    </section>
  );
}
