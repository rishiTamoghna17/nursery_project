import Link from "next/link";
import { Breadcrumbs } from "@/components/catalogue-preview";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export function PolicyDocumentLayout({
  path,
  title,
  summary,
  statusNotice,
  children,
}: {
  path: string;
  title: string;
  summary: string;
  statusNotice: string;
  children: React.ReactNode;
}) {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath={path} />

      <main id="main" tabIndex={-1} className="shell utility-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: title },
          ]}
        />

        <div className="policy-layout">
          <article className="policy-article">
            <header className="policy-header">
              <h1>{title}</h1>
              <p className="utility-lead">{summary}</p>
              <div className="prototype-banner" role="note">
                {statusNotice}
              </div>
            </header>

            <div className="policy-prose">{children}</div>
          </article>

          <aside className="policy-sidebar" aria-label="Nursery and policy pages">
            <h2>Store &amp; Policy Drafts</h2>
            <nav>
              <ul className="dialog-list">
                <li>
                  <Link href="/about" aria-current={path === "/about" ? "page" : undefined}>About Us</Link>
                </li>
                <li>
                  <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined}>Contact Us</Link>
                </li>
                <li>
                  <Link href="/shipping" aria-current={path === "/shipping" ? "page" : undefined}>Shipping Policy (Draft)</Link>
                </li>
                <li>
                  <Link href="/returns" aria-current={path === "/returns" ? "page" : undefined}>Returns &amp; Refunds (Draft)</Link>
                </li>
                <li>
                  <Link href="/privacy" aria-current={path === "/privacy" ? "page" : undefined}>Privacy Policy (Draft)</Link>
                </li>
                <li>
                  <Link href="/terms" aria-current={path === "/terms" ? "page" : undefined}>Terms &amp; Conditions (Draft)</Link>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
