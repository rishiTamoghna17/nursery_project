import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/catalogue-preview";
import { BotanicalPhoto } from "@/components/photo";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { photos } from "@/lib/home-content";
import { careGuides } from "@/lib/learn/guides";

export const metadata: Metadata = {
  title: "Learning Centre | Plant Care Guides | Nursery",
  description:
    "Practical general plant care guides for Indian homes and balconies: beginner gardening, indoor light, watering, soil, flowering, and fruit plants.",
  alternates: { canonical: "/learn" },
};

export default function LearnIndexPage() {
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
                { label: "Learning Centre" },
              ]}
            />
            <div className="collection-hero-grid">
              <div className="collection-hero-copy">
                <h1>Plant Care &amp; Learning Centre</h1>
                <p className="collection-hero-lead">
                  Practical guides for light, watering, potting mixes, and seasonal care.
                </p>
                <p className="collection-hero-summary">
                  Written as responsible general gardening guidance for homes and balconies. Species-specific
                  nursery notes will continue to expand as verified catalogue profiles are published.
                </p>
                <p className="small-copy">
                  {careGuides.length} general guides · Last reviewed 6 December 2026
                </p>
              </div>
              <BotanicalPhoto
                photo={photos.fern}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="collection-hero-photo"
                priority
              />
            </div>
          </div>
        </section>

        <section className="section shell" aria-labelledby="learn-grid-title">
          <div className="section-heading">
            <h2 id="learn-grid-title">All Care Guides</h2>
            <p>Choose a topic to read practical steps and matching plant ideas.</p>
          </div>
          <ul className="learn-grid">
            {careGuides.map((guide) => (
              <li key={guide.slug} className="learn-card">
                <Link href={`/learn/${guide.slug}`} className="learn-card-link">
                  <BotanicalPhoto
                    photo={photos[guide.photoKey]}
                    sizes="(min-width: 1024px) 24vw, (min-width: 768px) 45vw, 100vw"
                    className="learn-card-photo"
                  />
                  <div className="learn-card-meta small-copy">
                    <span>{guide.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readingTime}</span>
                  </div>
                  <h3>{guide.title}</h3>
                  <p>{guide.summary}</p>
                  <span className="category-cta" aria-hidden="true">
                    Read Guide <ArrowUpRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
