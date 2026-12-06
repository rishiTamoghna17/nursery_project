import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/catalogue-preview";
import { CartPageClient } from "@/components/cart-page-client";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Demo Shopping Cart | Nursery",
  description:
    "Review items in your demo nursery bag, adjust quantities, and preview checkout validation.",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath="/cart" />

      <main id="main" tabIndex={-1} className="shell utility-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Demo Cart" },
          ]}
        />
        <header className="utility-header">
          <h1>Demo Shopping Cart</h1>
          <p className="utility-lead">
            Preview cart synchronised with the shopping bag drawer. Prices and stock are demo fixtures; no inventory
            is reserved or order placed until Medusa is connected.
          </p>
        </header>

        <CartPageClient />
      </main>

      <SiteFooter />
    </div>
  );
}
