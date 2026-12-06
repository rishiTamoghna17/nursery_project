import type { Metadata, Viewport } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import { PreviewCart } from "@/components/preview-cart";
import { catalogueRepository } from "@/lib/catalogue/repository";
import type { Product } from "@/lib/catalogue/types";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Nursery | Plants for the way you live",
  description:
    "Explore the nursery storefront preview, browse sample plant collections, and find practical care advice.",
  alternates: {
    canonical: "/",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F8F7F0" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let products: readonly Product[] = [];
  try {
    const result = await catalogueRepository.listProducts({ pageSize: 100 });
    products = result.items;
  } catch {
    // Allow routes to render explicit backend/config status banners if Medusa is unreachable.
    products = [];
  }

  return (
    <html lang="en-IN" className={`${newsreader.variable} ${dmSans.variable}`}>
      <body>
        <PreviewCart products={products}>{children}</PreviewCart>
      </body>
    </html>
  );
}
