import Link from "next/link";
import { UserCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account — Shopzova",
  description: "Manage your Shopzova account, orders, and preferences.",
};

export default function AccountPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-20 h-20 flex items-center justify-center rounded-full bg-muted">
          <UserCircle className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-heading">
          My Account
        </h1>
        <p className="text-muted-foreground">
          Account management coming soon. You&apos;ll be able to track orders, manage
          addresses, and update your profile.
        </p>
        <Link
          href="/"
          className="mt-2 text-sm text-brand hover:underline underline-offset-4"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
