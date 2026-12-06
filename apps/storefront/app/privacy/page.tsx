import type { Metadata } from "next";
import { PolicyDocumentLayout } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft) | Nursery",
  description:
    "Draft privacy notice explaining preview browser storage and pending legal details prior to launch.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocumentLayout
      path="/privacy"
      title="Privacy Policy (Draft)"
      summary="Draft privacy framework explaining what this preview does today and which legal/analytics disclosures will be finalized prior to launch."
      statusNotice="Draft for business & legal review: legal entity details, grievance officer contact, and analytics consent rules must be finalized before collecting customer data."
    >
      <h2>1. Current Preview Behavior</h2>
      <p>
        In this storefront preview, demo shopping bag and wishlist selections are stored locally inside your browser
        (<code>localStorage</code>) and are not transmitted to a backend server. The checkout prototype validates form
        fields locally without storing personal or payment data, and newsletter sign-ups remain disabled unless a
        mailing service is explicitly configured.
      </p>

      <h2>2. Planned Data Collection at Launch</h2>
      <p>
        [Pending owner &amp; legal review] Once Medusa, Shipmozo, Razorpay, and WhatsApp support are enabled, this
        policy will specify the legal business entity collecting order/contact data, retention periods, third-party
        processors, and how customers can request data updates or deletion.
      </p>

      <h2>3. Analytics &amp; Cookies</h2>
      <p>
        [Pending owner confirmation] Any future GA4 or Meta Pixel instrumentation will follow the approved cookie and
        consent policy and will exclude sensitive personal information from analytics payloads.
      </p>

      <h2>4. Grievance Officer &amp; Contact</h2>
      <p>
        [Pending owner confirmation] Statutory grievance contact name, email, and postal address will be published
        before live operations begin.
      </p>
    </PolicyDocumentLayout>
  );
}
