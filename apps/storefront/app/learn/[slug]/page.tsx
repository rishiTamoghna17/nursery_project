import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ProductCard } from "@/components/catalogue-preview";
import { BotanicalPhoto } from "@/components/photo";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { catalogueRepository } from "@/lib/catalogue/repository";
import type { Product } from "@/lib/catalogue/types";
import { photos } from "@/lib/home-content";
import { careGuides, getGuideBySlug } from "@/lib/learn/guides";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return careGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Care Guide Not Found | Nursery" };
  }
  return {
    title: `${guide.title} | Learning Centre | Nursery`,
    description: `${guide.summary} ${guide.intro}`,
    alternates: { canonical: `/learn/${guide.slug}` },
  };
}

export default async function LearnGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  let relatedProducts: readonly Product[] = [];
  try {
    const maybeProducts = await Promise.all(
      guide.relatedProductSlugs.map((prodSlug) => catalogueRepository.getProductBySlug(prodSlug)),
    );
    relatedProducts = maybeProducts.filter((item): item is Product => item !== null);
  } catch {
    relatedProducts = [];
  }
  const relatedGuides = guide.relatedGuideSlugs
    .map((relSlug) => getGuideBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Learning Centre", item: "/learn" },
      { "@type": "ListItem", position: 3, name: guide.title, item: `/learn/${guide.slug}` },
    ],
  };

  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath="/learn" />

      <main id="main" tabIndex={-1}>
        <section className="collection-hero-band">
          <div className="shell">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Learning Centre", href: "/learn" },
                { label: guide.title },
              ]}
            />
            <div className="collection-hero-grid">
              <div className="collection-hero-copy">
                <h1>{guide.title}</h1>
                <p className="collection-hero-lead">{guide.summary}</p>
                <p className="collection-hero-summary">{guide.intro}</p>
                <p className="small-copy">
                  {guide.topic} · {guide.readingTime} · Updated {guide.updatedAt} · General gardening guidance
                </p>
              </div>
              <BotanicalPhoto
                photo={photos[guide.photoKey]}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="collection-hero-photo"
                priority
              />
            </div>
          </div>
        </section>

        <article className="section shell article-layout">
          <aside className="article-toc-col" aria-label="Table of contents">
            <div className="article-toc-card">
              <h2>Contents</h2>
              <nav aria-label="Article sections">
                <ol>
                  {guide.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>
              <Link href="/learn" className="text-link">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>All Care Guides</span>
              </Link>
            </div>
          </aside>

          <div className="article-body">
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="article-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.checklist && (
                  <ul className="article-checklist">
                    {section.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside className="article-disclaimer" role="note">
              <strong>Editorial note:</strong> This article offers general home gardening principles. Exact sun,
              humidity, and watering intervals vary by microclimate, pot material, and season.
            </aside>
          </div>
        </article>

        {relatedProducts.length > 0 && (
          <section className="section pale" aria-labelledby="guide-products-title">
            <div className="shell">
              <div className="section-heading">
                <div className="section-heading-row">
                  <h2 id="guide-products-title">Related Demo Plants &amp; Planters</h2>
                  <Link href="/collections/all" className="text-link">
                    Browse All Demo Plants <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
                <p>Sample catalogue items connected to this care topic.</p>
              </div>
              <ul className="product-grid">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
            </div>
          </section>
        )}

        {relatedGuides.length > 0 && (
          <section className="section shell" aria-labelledby="guide-related-title">
            <div className="section-heading">
              <h2 id="guide-related-title">Continue Reading</h2>
              <p>Related guides across light, watering, soil, and seasonal care.</p>
            </div>
            <ul className="learn-related-grid">
              {relatedGuides.map((rel) => (
                <li key={rel.slug} className="learn-related-card">
                  <Link href={`/learn/${rel.slug}`} className="learn-card-link">
                    <span className="small-copy">{rel.topic} · {rel.readingTime}</span>
                    <h3>{rel.title}</h3>
                    <p>{rel.summary}</p>
                    <span className="category-cta" aria-hidden="true">
                      Read Guide <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
