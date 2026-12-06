import { ArrowUpRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { BotanicalPhoto } from "@/components/photo";
import { CardWishlistButton, QuickAdd } from "@/components/preview-cart";
import { formatPrice, productHref, type Product } from "@/lib/home-content";

export type BreadcrumbItem = Readonly<{
  label: string;
  href?: string;
}>;

export function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`}>
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
              {!isLast && <ChevronRight size={14} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function ProductPrice({ product }: { product: Product }) {
  const mrp =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice
      : null;
  const discount = mrp ? Math.round(((mrp - product.price) / mrp) * 100) : 0;

  return (
    <div className="product-price">
      <strong className="price-current">
        <span className="sr-only">Demo selling price </span>
        {formatPrice(product.price)}
      </strong>
      {mrp && (
        <>
          <del className="price-mrp">
            <span className="sr-only">Demo MRP </span>
            {formatPrice(mrp)}
          </del>
          <span className="price-discount">{discount}% off</span>
        </>
      )}
    </div>
  );
}

export function CatalogueUnavailableState({
  title = "Nursery catalogue temporarily unavailable",
  detail,
  headingAs = "h2",
}: {
  title?: string;
  detail: string;
  headingAs?: "h1" | "h2";
}) {
  const Heading = headingAs;
  return (
    <div className="empty-state" role="alert">
      <Heading>{title}</Heading>
      <p>{detail}</p>
      <div className="empty-actions">
        <Link href="/" className="button">
          Retry Storefront
        </Link>
        <Link href="/learn" className="text-link">
          Browse Care Guides
        </Link>
      </div>
    </div>
  );
}

export function getStockLabel(product: Product): { text: string; soldOut: boolean } {
  const prefix = product.isDemo ? "Demo · " : "";
  if (product.stockStatus === "out_of_stock" || product.stockQuantity <= 0) {
    return { text: `${prefix}Sold out`, soldOut: true };
  }
  if (product.stockStatus === "low_stock") {
    return { text: `${prefix}Low stock (${product.stockQuantity} left)`, soldOut: false };
  }
  return { text: `${prefix}In stock (${product.stockQuantity})`, soldOut: false };
}

export function ProductCard({ product }: { product: Product }) {
  const { text, soldOut } = getStockLabel(product);
  const leadPhoto = product.images[0];

  return (
    <li className="product-card" id={product.slug}>
      <Link className="product-link" href={productHref(product.slug)}>
        <BotanicalPhoto
          photo={leadPhoto}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="product-photo"
        />
        <h3 className="product-title">
          <span>{product.name}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </h3>
      </Link>
      {product.botanicalName && (
        <p className="product-botanical">{product.botanicalName}</p>
      )}
      <p className="product-description">{product.shortDescription}</p>
      <div className="product-card-footer">
        <ProductPrice product={product} />
        <p className="product-status" data-sold-out={soldOut || undefined}>
          {text}
        </p>
        <div className="product-card-actions">
          <QuickAdd product={product} />
          <CardWishlistButton product={product} />
        </div>
      </div>
    </li>
  );
}
