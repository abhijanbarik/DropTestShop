import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Shopzova",
  description: "Get in touch with Shopzova for support, partnerships, or feedback.",
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-bold font-heading mb-4">Contact Us</h1>
      <p className="text-muted-foreground leading-relaxed mb-3">
        We&apos;d love to hear from you! For any queries, support requests, or partnership
        opportunities, reach out to us at:
      </p>
      <p className="text-brand font-semibold mb-8">support@shopzova.in</p>
      <Link
        href="/"
        className="text-sm text-brand hover:underline underline-offset-4"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
