import type { Metadata } from "next";
import { AccountClient } from "@/components/account-client";
import { Breadcrumbs } from "@/components/catalogue-preview";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Account Preview | Nursery",
  description:
    "Preview layout for customer sign-in, profile details, saved delivery addresses, and order history.",
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath="/account" />

      <main id="main" tabIndex={-1} className="shell utility-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Account Preview" },
          ]}
        />
        <header className="utility-header">
          <h1>Customer Account (Preview)</h1>
          <p className="utility-lead">
            Layout preview for sign-in, customer profile, saved addresses, and order tracking prior to Medusa customer
            integration.
          </p>
        </header>

        <AccountClient />
      </main>

      <SiteFooter />
    </div>
  );
}
