import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/catalogue-preview";
import { CheckoutClient } from "@/components/checkout-client";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Checkout Prototype | Nursery",
  description:
    "Preview customer information and Indian delivery address validation before live payment and shipping integration.",
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath="/checkout" />

      <main id="main" tabIndex={-1} className="shell utility-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Demo Cart", href: "/cart" },
            { label: "Checkout Prototype" },
          ]}
        />
        <header className="utility-header">
          <h1>Checkout Prototype</h1>
          <p className="utility-lead">
            Test address formatting and review an illustrative demo order summary. Live payments and courier booking
            remain disabled in this milestone.
          </p>
        </header>

        <CheckoutClient />
      </main>

      <SiteFooter />
    </div>
  );
}
