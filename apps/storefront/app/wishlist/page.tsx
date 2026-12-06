import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/catalogue-preview";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { WishlistClient } from "@/components/wishlist-client";

export const metadata: Metadata = {
  title: "Wishlist Preview | Nursery",
  description:
    "View and manage demo plants saved in your browser wishlist before customer accounts launch.",
  alternates: { canonical: "/wishlist" },
};

export default function WishlistPage() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath="/wishlist" />

      <main id="main" tabIndex={-1} className="shell utility-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Wishlist" },
          ]}
        />
        <header className="utility-header">
          <h1>Saved Wishlist (Preview)</h1>
          <p className="utility-lead">
            Compare plants you saved during this visit, move in-stock items to your demo cart, or remove items at
            any time.
          </p>
        </header>

        <WishlistClient />
      </main>

      <SiteFooter />
    </div>
  );
}
