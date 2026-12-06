import type { Metadata } from "next";
import { PolicyDocumentLayout } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Shipping Policy (Draft) | Nursery",
  description:
    "Draft shipping policy awaiting owner confirmation on courier partners, serviceable PIN codes, dispatch schedules, and shipping rates.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyDocumentLayout
      path="/shipping"
      title="Shipping Policy (Draft)"
      summary="Working outline for live-plant packaging and courier delivery. Final rates, cutoffs, and serviceable PIN codes require business approval."
      statusNotice="Draft for business & legal review: no delivery timelines, courier promises, shipping fees, or free-shipping thresholds are active or implied in this preview."
    >
      <h2>1. Serviceable PIN Codes &amp; Couriers</h2>
      <p>
        Live plants require transit routes that minimize time in closed boxes. Final PIN-code serviceability and
        courier assignment (including Shipmozo and Blue Dart route validation) will be verified before launch.
      </p>

      <h2>2. Dispatch Schedule &amp; Transit Timeframes</h2>
      <p>
        [Pending owner confirmation] Dispatch days (for example, avoiding weekend warehouse holds), handling times,
        and estimated transit windows by region will be published here once logistics workflows are finalized.
      </p>

      <h2>3. Shipping Fees</h2>
      <p>
        [Pending owner confirmation] Applicable delivery fees, weight/box rules for multi-plant or heavy ceramic pot
        orders, and any promotional shipping rules will appear clearly in the cart and checkout before payment.
      </p>

      <h2>4. Live-Plant Packaging</h2>
      <p>
        [Pending owner confirmation] Final soil-securing, moisture retention, and ventilated carton specifications
        will be documented once confirmed with the nursery packing team.
      </p>
    </PolicyDocumentLayout>
  );
}
