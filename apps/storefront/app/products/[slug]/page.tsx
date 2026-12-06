import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Breadcrumbs,
  CatalogueUnavailableState,
  getStockLabel,
  ProductCard,
  ProductPrice,
} from "@/components/catalogue-preview";
import { ProductGallery } from "@/components/product-gallery";
import { PincodeChecker, ProductPurchasePanel } from "@/components/product-purchase";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import {
  catalogueRepository,
  MedusaConfigError,
  MedusaUnavailableError,
} from "@/lib/catalogue/repository";
import { categoryConfigs } from "@/lib/catalogue/seed";
import { collectionHref } from "@/lib/home-content";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const product = await catalogueRepository.getProductBySlug(slug);
    if (!product) {
      return { title: "Plant Not Found | Nursery" };
    }
    return {
      title: `${product.name}${product.botanicalName ? ` (${product.botanicalName})` : ""} | Nursery`,
      description: `${product.shortDescription} ${product.description}`,
      alternates: {
        canonical: `/products/${product.slug}`,
      },
    };
  } catch {
    return { title: "Nursery Plant Details | Nursery" };
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let product = null;
  try {
    product = await catalogueRepository.getProductBySlug(slug);
  } catch (error) {
    if (error instanceof MedusaConfigError || error instanceof MedusaUnavailableError) {
      return (
        <div id="top" tabIndex={-1}>
          <a className="skip-link" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="shell section">
            <CatalogueUnavailableState detail={error.message} headingAs="h1" />
          </main>
          <SiteFooter />
        </div>
      );
    }
    throw error;
  }

  if (!product) {
    notFound();
  }

  const [relatedProducts] = await Promise.all([
    catalogueRepository.getRelatedProducts(product, 4),
  ]);

  const primaryCategory =
    categoryConfigs.find((cat) => cat.slug === product.category) ?? categoryConfigs[0];
  const stock = getStockLabel(product);

  const specRows: { label: string; value: string }[] = [];
  if (product.plantHeight) specRows.push({ label: "Approx. height (demo)", value: product.plantHeight });
  if (product.potSize) specRows.push({ label: "Supplied pot / size (demo)", value: product.potSize });
  if (product.plantStage) specRows.push({ label: "Plant stage (demo)", value: product.plantStage });
  if (product.propagationMethod) specRows.push({ label: "Propagation (demo)", value: product.propagationMethod });
  if (product.difficulty) {
    specRows.push({
      label: "Care level (demo)",
      value: product.difficulty === "beginner" ? "Beginner-friendly" : "Moderate care",
    });
  }
  if (product.environment) {
    specRows.push({
      label: "Growing environment (demo)",
      value: product.environment,
    });
  }
  if (product.sku) {
    specRows.push({
      label: "SKU",
      value: product.sku,
    });
  }

  const careRows: { label: string; value: string }[] = [];
  if (product.sunlightLabel) careRows.push({ label: "Sunlight (reference)", value: product.sunlightLabel });
  if (product.watering) careRows.push({ label: "Watering (reference)", value: product.watering });
  if (product.soil || product.fertiliser) {
    const soilParts = [product.soil, product.fertiliser].filter(Boolean).join(" ");
    careRows.push({ label: "Soil & fertiliser (reference)", value: soilParts });
  }
  if (product.floweringSeason) careRows.push({ label: "Flowering (reference)", value: product.floweringSeason });
  if (product.fruitingSeason) careRows.push({ label: "Fruiting (reference)", value: product.fruitingSeason });

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      {
        "@type": "ListItem",
        position: 2,
        name: primaryCategory.name,
        item: collectionHref(primaryCategory.slug),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `/products/${product.slug}`,
      },
    ],
  };

  // Structured Product/Offer schema is intentionally emitted only for verified non-demo inventory.
  const productJsonLd = !product.isDemo
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.price,
          availability:
            product.stockQuantity > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
        },
      }
    : null;

  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath={collectionHref(primaryCategory.slug)} />

      <main id="main" tabIndex={-1}>
        <section className="shell pdp-top">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: primaryCategory.name, href: collectionHref(primaryCategory.slug) },
              { label: product.name },
            ]}
          />

          <div className="pdp-grid">
            <ProductGallery images={product.images} productName={product.name} />

            <div className="pdp-info">
              <div className="pdp-title-block">
                <h1>{product.name}</h1>
                {product.botanicalName && (
                  <p className="pdp-botanical">{product.botanicalName}</p>
                )}
                <p className="small-copy">
                  Demo product listing · Specifications, prices, and stock counts will be verified from live nursery
                  inventory.
                </p>
              </div>

              <div className="pdp-price-block">
                <ProductPrice product={product} />
                <p className="product-status" data-sold-out={stock.soldOut || undefined}>
                  {stock.text}
                </p>
              </div>

              <p className="pdp-short-copy">{product.description}</p>

              {specRows.length > 0 && (
                <dl className="pdp-specs" aria-label="Size and pot specifications">
                  {specRows.map((row) => (
                    <div key={row.label} className="pdp-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <ProductPurchasePanel product={product} />

              <div className="pdp-delivery-box">
                <PincodeChecker />
                <div className="pdp-delivery-notes">
                  <h2>Delivery &amp; Packaging Preview</h2>
                  <p className="small-copy">
                    Live-plant packing details, courier coverage, and transit replacement policy will appear here once
                    shipping integration is finalized.
                  </p>
                </div>
                <aside className="pdp-confirmation-note" aria-label="Fields awaiting nursery-owner confirmation">
                  <strong>Pending nursery-owner confirmation:</strong> Selling price &amp; MRP, live stock count,
                  dispatch height, supplied pot dimensions, plant stage, propagation method, SKU photos, and final care
                  profile require owner verification before launch.
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className="section pale" aria-labelledby="pdp-care-title">
          <div className="shell pdp-care-grid">
            <div>
              <h2 id="pdp-care-title">
                {careRows.length > 0 ? "Plant Care Profile (Reference)" : "Care & Usage Notes (Reference)"}
              </h2>
              <p className="pdp-care-intro">
                General reference care notes for this demo listing. Nursery-verified watering, potting mix, and
                seasonal care instructions will replace preview defaults once confirmed by the owner.
              </p>
              <Link
                href={product.careGuideSlug ? `/#care-${product.careGuideSlug}` : "/#plant-care"}
                className="text-link"
              >
                <span>Read General Care Basics</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="pdp-care-details">
              {careRows.length > 0 && (
                <dl className="pdp-care-list">
                  {careRows.map((row) => (
                    <div key={row.label} className="pdp-care-item">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {product.careRecommendations.length > 0 && (
                <div className="pdp-recommendations">
                  <h3>Practical Tips</h3>
                  <ul>
                    {product.careRecommendations.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section shell" aria-labelledby="pdp-reviews-title">
          <div className="pdp-reviews-box">
            <h2 id="pdp-reviews-title">Customer Reviews</h2>
            <p>
              Verified customer reviews and plant-arrival photos will appear here after orders launch. No unverified
              ratings or placeholder testimonials are displayed on product pages.
            </p>
          </div>
        </section>

        <section className="section pale" aria-labelledby="pdp-related-title">
          <div className="shell">
            <div className="section-heading">
              <div className="section-heading-row">
                <h2 id="pdp-related-title">Related Plants &amp; Planters</h2>
                <Link href={collectionHref(primaryCategory.slug)} className="text-link">
                  Browse {primaryCategory.name}
                </Link>
              </div>
              <p>More demo items suited to similar light or pairing spaces.</p>
            </div>
            <ul className="product-grid">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
    </div>
  );
}
