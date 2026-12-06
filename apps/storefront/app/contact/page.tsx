import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDocumentLayout } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Contact Us (Preview) | Nursery",
  description:
    "Customer support and nursery contact placeholders pending owner-confirmed phone, email, WhatsApp, and address details.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PolicyDocumentLayout
      path="/contact"
      title="Contact Us"
      summary="Support channels and nursery contact details will be published here once confirmed by the business owner."
      statusNotice="Preview notice: no support phone number, WhatsApp Business line, email address, or physical nursery address is active on this preview yet."
    >
      <h2>Pending Contact Details</h2>
      <dl className="pdp-specs">
        <div className="pdp-spec-row">
          <dt>Registered / Brand Name</dt>
          <dd>[Pending owner confirmation]</dd>
        </div>
        <div className="pdp-spec-row">
          <dt>Nursery / Dispatch Address</dt>
          <dd>[Pending owner confirmation — no address published until verified]</dd>
        </div>
        <div className="pdp-spec-row">
          <dt>Customer Support Email</dt>
          <dd>[Pending owner confirmation]</dd>
        </div>
        <div className="pdp-spec-row">
          <dt>Support Phone &amp; Hours</dt>
          <dd>[Pending owner confirmation]</dd>
        </div>
        <div className="pdp-spec-row">
          <dt>WhatsApp Business Support</dt>
          <dd>[Planned for Phase 2 after number verification]</dd>
        </div>
        <div className="pdp-spec-row">
          <dt>GSTIN</dt>
          <dd>[Pending owner confirmation]</dd>
        </div>
      </dl>

      <h2>In the meantime</h2>
      <p>
        This storefront preview does not submit contact messages or trigger WhatsApp notifications yet. You can
        explore plant care topics in the <Link href="/learn" className="inline-link">Learning Centre</Link> or
        browse our <Link href="/collections/all" className="inline-link">demo plant catalogue</Link>.
      </p>
    </PolicyDocumentLayout>
  );
}
