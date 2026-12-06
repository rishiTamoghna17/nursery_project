import Link from "next/link";
import { StorefrontTools } from "@/components/storefront-tools";
import { categories, collectionHref, nurseryName } from "@/lib/home-content";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label={`${nurseryName} home`}>
      <svg width="32" height="34" viewBox="0 0 32 34" fill="none" aria-hidden="true">
        <path
          d="M16 31V13m0 13C9 25 6 21 5 16c6 0 10 3 11 8m0-4c7-1 10-5 11-10-6 0-10 3-11 8m0-3C11 13 10 8 12 3c5 3 6 7 4 12M10 31h12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span translate="no">{nurseryName}</span>
    </Link>
  );
}

export function SiteHeader({ activePath }: { activePath?: string }) {
  return (
    <header>
      <p className="announcement">
        A first look at our online nursery <span aria-hidden="true">·</span>{" "}
        <Link href="/collections/all">Browse demo plants</Link>
      </p>
      <div className="header-main">
        <div className="shell header-grid">
          <StorefrontTools>
            <Wordmark />
          </StorefrontTools>
        </div>
        <nav className="shell desktop-nav" aria-label="Main navigation">
          <Link href="/" aria-current={activePath === "/" ? "page" : undefined}>
            Home
          </Link>
          {categories.map((category) => {
            const href = collectionHref(category.slug);
            return (
              <Link
                href={href}
                key={category.id}
                aria-current={activePath === href ? "page" : undefined}
              >
                {category.name}
              </Link>
            );
          })}
          <Link href="/learn" aria-current={activePath === "/learn" ? "page" : undefined}>
            Care Guides
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-grid footer-grid-4">
        <div>
          <Wordmark />
          <p>Plants, planters and practical care.</p>
          <p className="footer-preview-note">
            Storefront preview: demo inventory, draft policies, and local-only cart/wishlist state.
          </p>
        </div>
        <div>
          <h2>Shop</h2>
          <Link href="/collections/all">All Demo Plants</Link>
          <Link href="/#best-sellers">Best Sellers</Link>
          <Link href="/cart">Demo Cart</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/account">Account Preview</Link>
        </div>
        <div>
          <h2>Learn</h2>
          <Link href="/learn">Learning Centre</Link>
          <Link href="/learn/beginner-gardening">Beginner Gardening</Link>
          <Link href="/learn/indoor-plant-care">Indoor Plant Care</Link>
          <Link href="/learn/balcony-gardening">Balcony Gardening</Link>
          <Link href="/learn/watering-guides">Watering Guides</Link>
        </div>
        <div>
          <h2>Nursery &amp; Policies</h2>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/shipping">Shipping (Draft)</Link>
          <Link href="/returns">Returns &amp; Refunds (Draft)</Link>
          <Link href="/privacy">Privacy Policy (Draft)</Link>
          <Link href="/terms">Terms (Draft)</Link>
        </div>
      </div>
    </footer>
  );
}
