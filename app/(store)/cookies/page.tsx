import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy — Shopzova",
  description: "Understand how Shopzova uses cookies and similar tracking technologies.",
};

export default function CookiesPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-bold font-heading mb-4">Cookie Policy</h1>
      <p className="text-muted-foreground leading-relaxed mb-3">
        Shopzova uses cookies and similar technologies to enhance your browsing experience,
        analyze site traffic, and personalize content.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        This page is a placeholder. A full cookie policy will be published before launch.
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
