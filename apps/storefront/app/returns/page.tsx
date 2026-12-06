import type { Metadata } from "next";
import { PolicyDocumentLayout } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Returns & Refunds Policy (Draft) | Nursery",
  description:
    "Draft returns, transit-damage reporting, replacement, and refund policy awaiting business and legal review.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPolicyPage() {
  return (
    <PolicyDocumentLayout
      path="/returns"
      title="Returns &amp; Refunds Policy (Draft)"
      summary="Working outline for handling transit damage, missing items, replacements, and Razorpay refunds. All windows and conditions require owner approval."
      statusNotice="Draft for business & legal review: no replacement guarantees, return eligibility windows, or refund turnaround timeframes are final until approved by the owner."
    >
      <h2>1. Reporting Transit Damage or Wrong Items</h2>
      <p>
        [Pending owner confirmation] Because live plants are perishable, the final policy will specify the reporting
        window after delivery, required unboxing/plant photographs, and the verified support channel for claims.
      </p>

      <h2>2. Eligibility for Replacements vs. Refunds</h2>
      <p>
        [Pending owner confirmation] Criteria distinguishing minor leaf bruising during transit from severe stem/root
        damage, non-returnable custom orders, and return conditions for planters/add-ons will be confirmed before
        go-live.
      </p>

      <h2>3. Cancellations &amp; Refund Processing</h2>
      <p>
        [Pending owner confirmation] Order cancellation cutoffs prior to dispatch and Razorpay refund processing
        timelines to the original payment method will be published here after payment reconciliation testing.
      </p>
    </PolicyDocumentLayout>
  );
}
