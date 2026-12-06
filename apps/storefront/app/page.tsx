import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CatalogueUnavailableState, ProductCard } from "@/components/catalogue-preview";
import { Newsletter } from "@/components/newsletter";
import { BotanicalPhoto } from "@/components/photo";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { catalogueRepository } from "@/lib/catalogue/repository";
import type { CategoryConfig, Product } from "@/lib/catalogue/types";
import {
  categories as defaultCategories,
  collectionHref,
  collections,
  guides,
  photos,
  resolveLegacyBrowseRedirect,
  resolveLegacyPlantRedirect,
} from "@/lib/home-content";

export const dynamic = "force-dynamic";

const editorialSizes = "(min-width: 768px) 52vw, 100vw";

function SectionHeading({
  title,
  id,
  action,
  children,
}: {
  title: string;
  id: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-row">
        <h2 id={id}>{title}</h2>
        {action}
      </div>
      {children && <p>{children}</p>}
    </div>
  );
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ browse?: string; plant?: string }>;
}) {
  const params = await searchParams;
  const legacyPlantUrl = resolveLegacyPlantRedirect(params.plant);
  if (legacyPlantUrl) {
    redirect(legacyPlantUrl);
  }
  const legacyBrowseUrl = resolveLegacyBrowseRedirect(params.browse);
  if (legacyBrowseUrl) {
    redirect(legacyBrowseUrl);
  }

  let liveCategories: readonly CategoryConfig[] = defaultCategories;
  let bestSellers: readonly Product[] = [];
  let catalogueError: string | null = null;

  try {
    const [fetchedCategories, fetchedCatalogue] = await Promise.all([
      catalogueRepository.listCategories(),
      catalogueRepository.listProducts({ pageSize: 100 }),
    ]);
    if (fetchedCategories.length > 0) {
      liveCategories = fetchedCategories;
    }
    const flaggedBestSellers = fetchedCatalogue.items.filter((product) => product.bestseller);
    bestSellers = (flaggedBestSellers.length > 0 ? flaggedBestSellers : fetchedCatalogue.items).slice(
      0,
      4,
    );
  } catch (error) {
    catalogueError =
      error instanceof Error
        ? error.message
        : "Unable to load live nursery inventory from Medusa.";
  }

  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath="/" />

      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              Plants for the<br className="hero-break" /> way you <em>live.</em>
            </h1>
            <p>
              Preview plants for your windowsill, balcony or garden, with care advice for wherever you grow.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/#best-sellers">
                Shop Now <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/#plant-care">Explore Plant Care</Link>
            </div>
          </div>
          <BotanicalPhoto photo={photos.hero} sizes={editorialSizes} className="hero-photo" priority />
        </section>

        <section className="section shell" id="categories" aria-labelledby="categories-title" tabIndex={-1}>
          <SectionHeading title="Find Your Kind of Green" id="categories-title">
            Explore six ways to start or grow your garden.
          </SectionHeading>
          <ul className="category-grid">
            {liveCategories.map((category) => (
              <li key={category.id} id={`category-${category.legacyId}`}>
                <Link className="category-card" href={collectionHref(category.slug)}>
                  <BotanicalPhoto
                    photo={category.photo}
                    sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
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
        </section>

        <section className="section pale" id="best-sellers" aria-labelledby="best-title" tabIndex={-1}>
          <div className="shell">
            <SectionHeading
              title="Best Sellers"
              id="best-title"
              action={
                <Link className="text-link" href="/collections/all">
                  View All Demo Plants <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              }
            >
              Sample selection for the storefront preview. Prices, stock and rankings use demo data until nursery inventory is connected.
            </SectionHeading>
            {catalogueError ? (
              <CatalogueUnavailableState detail={catalogueError} />
            ) : (
              <ul className="product-grid">
                {bestSellers.map((plant) => (
                  <ProductCard key={plant.id} product={plant} />
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="section shell" id="collections" aria-labelledby="collections-title" tabIndex={-1}>
          <SectionHeading title="Featured Collections" id="collections-title">
            Ideas for the spaces you tend every day.
          </SectionHeading>
          <div className="collection-grid">
            {collections.map((item) => (
              <article key={item.id}>
                <Link className="collection-card" href={collectionHref(item.slug)}>
                  <BotanicalPhoto photo={item.photo} sizes={editorialSizes} className="collection-photo" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="text-link" aria-hidden="true">
                    Explore {item.title} <ArrowUpRight size={16} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section story" aria-labelledby="story-title">
          <div className="shell editorial">
            <BotanicalPhoto photo={photos.fern} sizes={editorialSizes} className="story-photo" />
            <div className="editorial-copy">
              <h2 id="story-title">From Our Nursery to Your Home</h2>
              <p>
                We already sell live plants through Amazon, Flipkart and Meesho. We’re building a place where you can
                browse our nursery’s own catalogue and find care advice alongside each plant.
              </p>
              <Link className="text-link" href="/#plant-care">
                Browse Care Notes <ArrowDown size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="section shell" id="plant-care" aria-labelledby="care-title" tabIndex={-1}>
          <SectionHeading
            title="Plant Care Starts Here"
            id="care-title"
            action={
              <Link className="text-link" href="/learn">
                Open Learning Centre <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            }
          >
            Three things to consider before you bring a plant home.
          </SectionHeading>
          <div className="care-grid">
            {guides.map((guide) => (
              <article id={`care-${guide.id}`} key={guide.id} tabIndex={-1}>
                <h3>{guide.title}</h3>
                <p>{guide.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section pale review-section" aria-labelledby="reviews-title">
          <div className="shell">
            <SectionHeading title="Customer Reviews" id="reviews-title">
              Verified customer reviews from direct storefront orders will appear here after launch. No unverified
              testimonials or ratings are shown in this preview.
            </SectionHeading>
          </div>
        </section>

        <section className="section shell signup" aria-labelledby="newsletter-title">
          <div>
            <h2 id="newsletter-title">Notes From the Nursery</h2>
            <p>Seasonal care tips and news from the shop.</p>
          </div>
          <Newsletter />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
