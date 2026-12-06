import {
  approved,
  categoryConfigs,
  curatedCollections,
  guides,
  legacyBrowseToSlug,
  legacyProductSlugToSlug,
  nurseryName,
  photos,
  seedProducts,
} from "./catalogue/seed.ts";

export type {
  CatalogueQuery,
  CatalogueResult,
  CategoryConfig,
  CategorySlug,
  CollectionViewInfo,
  CuratedCollectionConfig,
  Photo,
  PlantId,
  PriceRangeKey,
  Product,
  SortOption,
  StockStatus,
  SunlightLevel,
} from "./catalogue/types.ts";

export { approved, guides, nurseryName, photos };

export const categories = categoryConfigs;
export const plants = seedProducts;
export const bestSellers = seedProducts.filter((product) => product.bestseller);
export const collections = curatedCollections.filter(
  (col) => col.slug === "indoor-edit" || col.slug === "balcony-in-bloom",
);

export function collectionHref(slug?: string): string {
  if (!slug) return "/collections/all";
  const mapped = legacyBrowseToSlug[slug] ?? slug;
  return `/collections/${encodeURIComponent(mapped)}`;
}

export function productHref(slug: string): string {
  const mapped = legacyProductSlugToSlug[slug] ?? slug;
  return `/products/${encodeURIComponent(mapped)}`;
}

export function resolveLegacyBrowseRedirect(browse?: string): string | null {
  if (!browse) return null;
  const mapped = legacyBrowseToSlug[browse];
  if (mapped) return `/collections/${encodeURIComponent(mapped)}`;
  if (
    categoryConfigs.some((c) => c.slug === browse) ||
    curatedCollections.some((c) => c.slug === browse)
  ) {
    return `/collections/${encodeURIComponent(browse)}`;
  }
  return null;
}

export function resolveLegacyPlantRedirect(plantSlug?: string): string | null {
  if (!plantSlug) return null;
  const mapped = legacyProductSlugToSlug[plantSlug] ?? plantSlug;
  const found = seedProducts.find((p) => p.slug === mapped || p.id === mapped);
  return found ? `/products/${encodeURIComponent(found.slug)}` : null;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number) => inr.format(amount);
