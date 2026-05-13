import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Shopzova",
  description: "Learn more about Shopzova and our mission to deliver premium products across India.",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-bold font-heading mb-4">About Us</h1>
      <p className="text-muted-foreground leading-relaxed mb-3">
        Shopzova is India&apos;s fastest-growing online marketplace for premium lifestyle products.
        We curate the best electronics, fashion, beauty, and home decor items from trusted sellers
        and deliver them to your doorstep at unbeatable prices.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        Our mission is to make quality products accessible to everyone across India, with fast delivery,
        secure payments, and hassle-free returns.
      </p>
      <Link
        href="/"
        className="text-sm text-brand hover:underline underline-offset-4"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
