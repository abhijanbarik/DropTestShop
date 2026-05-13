import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions — Shopzova",
  description: "Read the terms and conditions governing the use of Shopzova services.",
};

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-bold font-heading mb-4">Terms & Conditions</h1>
      <p className="text-muted-foreground leading-relaxed mb-3">
        By using Shopzova, you agree to these terms and conditions. These terms govern your
        access to and use of our website, products, and services.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        This page is a placeholder. Full terms and conditions will be published before launch.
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
