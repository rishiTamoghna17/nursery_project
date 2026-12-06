import type { Metadata } from "next";
import Link from "next/link";
import { BotanicalPhoto } from "@/components/photo";
import { PolicyDocumentLayout } from "@/components/policy-page";
import { photos } from "@/lib/home-content";

export const metadata: Metadata = {
  title: "About Us | Nursery",
  description:
    "Background on our direct-to-consumer nursery storefront and our focus on healthy live plants and clear care advice.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PolicyDocumentLayout
      path="/about"
      title="About Our Nursery"
      summary="Building a direct online nursery focused on clear plant facts, thoughtful care advice, and honest storefront listings."
      statusNotice="Preview copy: brand name, nursery location, team details, and authentic growing-space photography are awaiting owner confirmation."
    >
      <div className="policy-photo-wrap">
        <BotanicalPhoto
          photo={photos.fern}
          sizes="(min-width: 1024px) 680px, 100vw"
          className="story-photo"
        />
      </div>

      <h2>Why we are building this direct storefront</h2>
      <p>
        Our nursery already fulfills live plant orders through Indian marketplaces including Amazon, Flipkart, and
        Meesho. This storefront is being built to offer our own catalogue directly, with structured plant-care
        profiles alongside every listing.
      </p>

      <h2>What matters to us</h2>
      <ul>
        <li>Matching customers with plants suited to their actual indoor or balcony sunlight.</li>
        <li>Communicating realistic plant size, pot details, and availability clearly before checkout.</li>
        <li>Providing straightforward care guidance before and after delivery via our{" "}
          <Link href="/learn" className="inline-link">Learning Centre</Link>.
        </li>
      </ul>

      <h2>Details pending owner confirmation</h2>
      <p>
        The final storefront brand name, physical nursery address, years in operation, and authentic nursery
        photography will replace these preview placeholders before public launch.
      </p>
    </PolicyDocumentLayout>
  );
}
