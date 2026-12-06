import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export default function NotFound() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="shell not-found">
        <h1>We could not find that plant or page.</h1>
        <p>
          The link may have moved or the URL may not match an active demo plant or category in this storefront
          preview.
        </p>
        <div className="empty-actions">
          <Link href="/" className="button">Return to Homepage</Link>
          <Link href="/collections/all" className="text-link">Browse All Demo Plants</Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
