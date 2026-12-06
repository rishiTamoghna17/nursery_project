import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs, CatalogueUnavailableState } from "@/components/catalogue-preview";
import { CollectionBrowser } from "@/components/collection-browser";
import { BotanicalPhoto } from "@/components/photo";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import {
  catalogueRepository,
  MedusaConfigError,
  MedusaUnavailableError,
} from "@/lib/catalogue/repository";
import type { PlantType, PriceRangeKey, SortOption, SuitableForTag, SunlightLevel } from "@/lib/catalogue/types";
import { collectionHref } from "@/lib/home-content";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    q?: string;
    sort?: string;
    price?: string;
    sunlight?: string;
    type?: string;
    suitable?: string;
    inStock?: string;
    page?: string;
  }>;
};

function parseCsv<T extends string>(raw?: string): T[] {
  return raw ? raw.split(",").map((s) => s.trim()).filter((s): s is T => Boolean(s)) : [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const collection = await catalogueRepository.getCollectionBySlug(slug);
    if (!collection) {
      return { title: "Collection Not Found | Nursery" };
    }
    return {
      title: `${collection.title} | Nursery`,
      description: `${collection.description} ${collection.heroSummary}`,
      alternates: {
        canonical: `/collections/${collection.canonicalSlug}`,
      },
    };
  } catch {
    return { title: "Nursery Collection | Nursery" };
  }
}

export default async function CollectionPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const query = await searchParams;

  let collection = null;
  try {
    collection = await catalogueRepository.getCollectionBySlug(slug);
  } catch (error) {
    if (error instanceof MedusaConfigError || error instanceof MedusaUnavailableError) {
      return (
        <div id="top" tabIndex={-1}>
          <a className="skip-link" href="#main">Skip to content</a>
          <SiteHeader activePath={`/collections/${slug}`} />
          <main id="main" tabIndex={-1} className="shell section">
            <CatalogueUnavailableState detail={error.message} headingAs="h1" />
          </main>
          <SiteFooter />
        </div>
      );
    }
    throw error;
  }

  if (!collection) {
    notFound();
  }

  const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
  const pageSize = 4;

  const [fullListing, initialResult, allCategories] = await Promise.all([
    catalogueRepository.listProducts({ collectionSlug: collection.slug, pageSize: 100 }),
    catalogueRepository.listProducts({
      collectionSlug: collection.slug,
      q: query.q,
      sort: (query.sort as SortOption | undefined) ?? "featured",
      priceRange: (query.price as PriceRangeKey | undefined) ?? "all",
      plantTypes: parseCsv<PlantType>(query.type),
      suitableFor: parseCsv<SuitableForTag>(query.suitable),
      sunlightLevels: parseCsv<SunlightLevel>(query.sunlight),
      inStockOnly: query.inStock === "1",
      page,
      pageSize,
    }),
    catalogueRepository.listCategories(),
  ]);

  const relatedCategories = allCategories.filter((cat) => cat.slug !== collection.canonicalSlug);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: collection.title, item: `/collections/${collection.slug}` },
    ],
  };

  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath={`/collections/${collection.canonicalSlug}`} />

      <main id="main" tabIndex={-1}>
        <section className="collection-hero-band">
          <div className="shell">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Categories", href: "/#categories" },
                { label: collection.title },
              ]}
            />
            <div className="collection-hero-grid">
              <div className="collection-hero-copy">
                <h1>{collection.title}</h1>
                <p className="collection-hero-lead">{collection.description}</p>
                <p className="collection-hero-summary">{collection.heroSummary}</p>
                <p className="small-copy">
                  {fullListing.totalCount} demo {fullListing.totalCount === 1 ? "entry" : "entries"} · Prices, heights, and
                  stock counts use demo fixtures until nursery inventory is connected.
                </p>
              </div>
              <BotanicalPhoto
                photo={collection.photo}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="collection-hero-photo"
                priority
              />
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="section shell small-copy">Loading collection…</div>}>
          <CollectionBrowser
            collection={collection}
            products={fullListing.items}
            initialResult={initialResult}
            pageSize={pageSize}
          />
        </Suspense>

        <section className="section pale" aria-labelledby="related-categories-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="related-categories-title">Explore Other Categories</h2>
              <p>Browse across indoor, balcony, flowering, fruit, and planter essentials.</p>
            </div>
            <ul className="category-grid related-category-grid">
              {relatedCategories.map((category) => (
                <li key={category.id}>
                  <Link className="category-card" href={collectionHref(category.slug)}>
                    <BotanicalPhoto
                      photo={category.photo}
                      sizes="(min-width: 1024px) 18vw, (min-width: 768px) 33vw, 50vw"
                      className="category-photo"
                    />
                    <h3>{category.name}</h3>
                    <p className="category-description">{category.description}</p>
                    <span className="category-cta" aria-hidden="true">
                      Browse <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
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
    </div>
  );
}
