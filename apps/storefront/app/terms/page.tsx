import type { Metadata } from "next";
import { PolicyDocumentLayout } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft) | Nursery",
  description:
    "Draft storefront terms and conditions awaiting legal entity, GST, pricing, and governing-law confirmation.",
  alternates: { canonical: "/terms" },
};

export default function TermsPolicyPage() {
  return (
    <PolicyDocumentLayout
      path="/terms"
      title="Terms &amp; Conditions (Draft)"
      summary="Draft terms governing use of the online nursery storefront once live commerce opens."
      statusNotice="Draft for business & legal review: legal entity identity, GST/tax terms, order acceptance rules, and jurisdiction must be supplied before launch."
    >
      <h2>1. Preview Status &amp; Demo Fixtures</h2>
      <p>
        All product listings, heights, pot dimensions, prices, MRP comparisons, and stock counts currently shown on
        this preview site are illustrative demo fixtures. They do not constitute an offer for sale.
      </p>

      <h2>2. Legal Entity &amp; Contracting Party</h2>
      <p>
        [Pending owner &amp; legal review] Full registered business name, GSTIN, registered office address, and
        authorized contact details will be inserted here prior to accepting customer orders.
      </p>

      <h2>3. Pricing, Taxes &amp; Natural Variation</h2>
      <p>
        [Pending owner confirmation] Final terms will address GST-inclusive pricing, stock/order acceptance, and the
        natural variation expected in live plants compared to representative SKU photographs.
      </p>

      <h2>4. Governing Law &amp; Disputes</h2>
      <p>
        [Pending legal review] Applicable Indian law and court jurisdiction for dispute resolution will be confirmed
        with legal counsel prior to launch.
      </p>
    </PolicyDocumentLayout>
  );
}
