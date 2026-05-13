import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Shopzova",
  description: "Learn how Shopzova collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-bold font-heading mb-4">Privacy Policy</h1>
      <p className="text-muted-foreground leading-relaxed mb-3">
        Your privacy is important to us. Shopzova is committed to protecting your personal
        information and ensuring transparency about how we use your data.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        This page is a placeholder. A full privacy policy will be published before launch.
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
