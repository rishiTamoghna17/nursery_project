import { categoryConfigs, curatedCollections, photos, seedProducts } from "./seed.ts";
import type {
  CategoryConfig,
  CategorySlug,
  DifficultyLevel,
  Photo,
  PlantType,
  Product,
  StockStatus,
  SuitableForTag,
  SunlightLevel,
} from "./types.ts";

export type RawMedusaPlantCareProfile = {
  id?: string;
  botanical_name?: string | null;
  short_description?: string | null;
  plant_height?: string | null;
  pot_size?: string | null;
  plant_stage?: string | null;
  propagation_method?: string | null;
  sunlight_level?: SunlightLevel | null;
  sunlight_label?: string | null;
  watering?: string | null;
  soil?: string | null;
  fertiliser?: string | null;
  flowering_season?: string | null;
  fruiting_season?: string | null;
  difficulty?: DifficultyLevel | null;
  environment?: string | null;
  care_guide_slug?: string | null;
  care_recommendations?: string[] | null;
  plant_types?: string[] | null;
  suitable_for?: string[] | null;
  compare_at_price?: number | null;
  featured?: boolean | null;
  bestseller?: boolean | null;
  is_demo?: boolean | null;
};

export type RawMedusaVariant = {
  id: string;
  title?: string | null;
  sku?: string | null;
  manage_inventory?: boolean | null;
  allow_backorder?: boolean | null;
  inventory_quantity?: number | null;
  calculated_price?: {
    calculated_amount?: number | null;
    original_amount?: number | null;
    currency_code?: string | null;
  } | null;
  prices?: Array<{
    amount?: number | null;
    currency_code?: string | null;
  }> | null;
};

export type RawMedusaProduct = {
  id: string;
  title: string;
  handle: string;
  subtitle?: string | null;
  description?: string | null;
  thumbnail?: string | null;
  images?: Array<{ id?: string; url: string }> | null;
  categories?: Array<{ id: string; handle: string; name: string; description?: string | null }> | null;
  collection?: { id: string; handle: string; title: string } | null;
  tags?: Array<{ id?: string; value: string }> | null;
  variants?: RawMedusaVariant[] | null;
  plant_care_profile?: RawMedusaPlantCareProfile | null;
};

export type RawMedusaCategory = {
  id: string;
  handle: string;
  name: string;
  description?: string | null;
};

export type RawMedusaCollection = {
  id: string;
  handle: string;
  title: string;
};

const VALID_CATEGORY_SLUGS = new Set<CategorySlug>([
  "palm-trees",
  "ornamental-plants",
  "indoor-plants",
  "outdoor-plants",
  "fruit-plants",
  "plant-add-ons",
]);

const VALID_PLANT_TYPES = new Set<PlantType>([
  "foliage",
  "flowering",
  "fruiting",
  "trailing",
  "planter",
]);

const VALID_SUITABLE_FOR = new Set<SuitableForTag>([
  "beginner-friendly",
  "pet-friendly",
  "balcony-friendly",
]);

const PLACEHOLDER_ALT_BY_FILE: Record<string, string> = Object.fromEntries(
  Object.values(photos).map((photo) => [photo.src, photo.alt]),
);

const SEED_PRODUCT_BY_SLUG = new Map(seedProducts.map((product) => [product.slug, product]));

function toCategorySlug(handle?: string): CategorySlug | null {
  if (!handle) return null;
  return VALID_CATEGORY_SLUGS.has(handle as CategorySlug) ? (handle as CategorySlug) : null;
}

export function adaptMedusaCategory(raw: RawMedusaCategory): CategoryConfig {
  const existing = categoryConfigs.find((cat) => cat.slug === raw.handle);
  if (existing) {
    return {
      ...existing,
      id: raw.id || existing.id,
      name: raw.name || existing.name,
      description: raw.description?.trim() || existing.description,
    };
  }

  return {
    id: raw.id,
    slug: (toCategorySlug(raw.handle) ?? "indoor-plants") as CategorySlug,
    legacyId: raw.handle,
    name: raw.name,
    description: raw.description?.trim() || "Live plants and planters curated for Indian homes.",
    heroSummary:
      raw.description?.trim() || "Nursery collection served dynamically from the Medusa catalogue.",
    photo: photos.indoor,
  };
}

export function adaptMedusaImage(
  rawUrl: string,
  productHandle: string,
  productTitle: string,
  index: number,
): Photo {
  const seedMatch = SEED_PRODUCT_BY_SLUG.get(productHandle);
  const seedPhotoAtIndex = seedMatch?.images[index];

  try {
    const parsed = rawUrl.startsWith("http") ? new URL(rawUrl) : null;
    const pathname = parsed ? parsed.pathname : rawUrl;
    if (pathname.startsWith("/botanical/")) {
      if (seedPhotoAtIndex && seedPhotoAtIndex.src === pathname) {
        return seedPhotoAtIndex;
      }
      return {
        src: pathname,
        alt:
          PLACEHOLDER_ALT_BY_FILE[pathname] ??
          `Placeholder botanical image for ${productTitle}`,
        kind: "placeholder",
        label: index === 0 ? "Specimen view (placeholder)" : `View ${index + 1} (placeholder)`,
      };
    }
  } catch {
    // Preserve original URL below
  }

  return {
    src: rawUrl,
    alt: `${productTitle} specimen photograph ${index > 0 ? `(view ${index + 1})` : ""}`.trim(),
    kind: "approved",
    label: index === 0 ? "Nursery specimen photo" : `View ${index + 1}`,
  };
}

export function resolveVariantInventory(variant?: RawMedusaVariant | null): {
  stockStatus: StockStatus;
  stockQuantity: number;
} {
  if (!variant) {
    return { stockStatus: "out_of_stock", stockQuantity: 0 };
  }

  if (variant.manage_inventory === false) {
    return { stockStatus: "in_stock", stockQuantity: 10 };
  }

  const rawQty =
    typeof variant.inventory_quantity === "number" && Number.isFinite(variant.inventory_quantity)
      ? Math.max(0, Math.floor(variant.inventory_quantity))
      : 0;

  if (rawQty <= 0) {
    return { stockStatus: "out_of_stock", stockQuantity: 0 };
  }
  if (rawQty <= 3) {
    return { stockStatus: "low_stock", stockQuantity: rawQty };
  }
  return { stockStatus: "in_stock", stockQuantity: rawQty };
}

export function resolveVariantPricing(
  variant?: RawMedusaVariant | null,
  profile?: RawMedusaPlantCareProfile | null,
): { price: number; compareAtPrice?: number } {
  const calculated = variant?.calculated_price;
  let price = 0;

  if (typeof calculated?.calculated_amount === "number" && Number.isFinite(calculated.calculated_amount)) {
    price = Math.round(calculated.calculated_amount);
  } else {
    const inrPrice = variant?.prices?.find(
      (entry) => entry.currency_code?.toLowerCase() === "inr" && typeof entry.amount === "number",
    );
    if (inrPrice && typeof inrPrice.amount === "number") {
      price = Math.round(inrPrice.amount);
    }
  }

  let compareAtPrice: number | undefined;
  if (
    typeof calculated?.original_amount === "number" &&
    calculated.original_amount > price
  ) {
    compareAtPrice = Math.round(calculated.original_amount);
  } else if (
    typeof profile?.compare_at_price === "number" &&
    profile.compare_at_price > price
  ) {
    compareAtPrice = Math.round(profile.compare_at_price);
  }

  return { price, compareAtPrice };
}

function deriveShortDescription(raw: RawMedusaProduct, profile?: RawMedusaPlantCareProfile | null): string {
  if (profile?.short_description?.trim()) {
    return profile.short_description.trim();
  }
  if (raw.description?.trim()) {
    const firstSentence = raw.description.trim().split(/(?<=[.!?])\s+/)[0] ?? raw.description.trim();
    return firstSentence.length > 110 ? `${firstSentence.slice(0, 107).trimEnd()}…` : firstSentence;
  }
  return "Live nursery selection curated for Indian homes and balconies.";
}

export function adaptMedusaProduct(raw: RawMedusaProduct): Product {
  const profile = raw.plant_care_profile ?? null;
  const primaryVariant = raw.variants?.[0] ?? null;

  const mappedCategories = (raw.categories ?? [])
    .map((cat) => toCategorySlug(cat.handle))
    .filter((slug): slug is CategorySlug => Boolean(slug));
  const categoriesList: readonly CategorySlug[] =
    mappedCategories.length > 0 ? mappedCategories : ["indoor-plants"];

  const rawUrls = (raw.images ?? []).map((img) => img.url).filter(Boolean);
  if (rawUrls.length === 0 && raw.thumbnail) {
    rawUrls.push(raw.thumbnail);
  }
  const adaptedImages: Photo[] =
    rawUrls.length > 0
      ? rawUrls.map((url, idx) => adaptMedusaImage(url, raw.handle, raw.title, idx))
      : [photos.indoor];

  const { stockStatus, stockQuantity } = resolveVariantInventory(primaryVariant);
  const { price, compareAtPrice } = resolveVariantPricing(primaryVariant, profile);

  const rawPlantTypes = (profile?.plant_types ?? []).filter((t): t is PlantType =>
    VALID_PLANT_TYPES.has(t as PlantType),
  );
  const plantTypes: readonly PlantType[] =
    rawPlantTypes.length > 0
      ? rawPlantTypes
      : categoriesList[0] === "plant-add-ons"
        ? ["planter"]
        : ["foliage"];

  const suitableFor = (profile?.suitable_for ?? []).filter((t): t is SuitableForTag =>
    VALID_SUITABLE_FOR.has(t as SuitableForTag),
  );

  const tags = (raw.tags ?? []).map((t) => t.value).filter(Boolean);

  return {
    id: raw.id,
    slug: raw.handle,
    name: raw.title,
    botanicalName: profile?.botanical_name?.trim() || undefined,
    category: categoriesList[0],
    categories: categoriesList,
    description:
      raw.description?.trim() ||
      profile?.short_description?.trim() ||
      "Nursery plant or planter entry synced from Medusa.",
    shortDescription: deriveShortDescription(raw, profile),
    price,
    compareAtPrice,
    images: adaptedImages,
    plantHeight: profile?.plant_height?.trim() || undefined,
    potSize: profile?.pot_size?.trim() || undefined,
    plantStage: profile?.plant_stage?.trim() || undefined,
    propagationMethod: profile?.propagation_method?.trim() || undefined,
    sunlight: profile?.sunlight_level ?? undefined,
    sunlightLabel: profile?.sunlight_label?.trim() || undefined,
    watering: profile?.watering?.trim() || undefined,
    soil: profile?.soil?.trim() || undefined,
    fertiliser: profile?.fertiliser?.trim() || undefined,
    floweringSeason: profile?.flowering_season?.trim() || undefined,
    fruitingSeason: profile?.fruiting_season?.trim() || undefined,
    difficulty: profile?.difficulty ?? undefined,
    environment: profile?.environment?.trim() || undefined,
    variantId: primaryVariant?.id,
    sku: primaryVariant?.sku ?? undefined,
    stockStatus,
    stockQuantity,
    careGuideSlug: profile?.care_guide_slug?.trim() || undefined,
    careRecommendations: (profile?.care_recommendations ?? []).filter(Boolean),
    plantTypes,
    suitableFor,
    tags: tags.length > 0 ? tags : [...plantTypes, ...suitableFor],
    featured: Boolean(profile?.featured),
    bestseller: Boolean(profile?.bestseller),
    isDemo: profile?.is_demo ?? true,
  };
}

export function resolveCollectionHeroDefaults(slug: string, title?: string) {
  const category = categoryConfigs.find((cat) => cat.slug === slug);
  if (category) {
    return {
      title: title || category.name,
      description: category.description,
      heroSummary: category.heroSummary,
      photo: category.photo,
      canonicalSlug: category.slug,
      kind: "category" as const,
    };
  }

  const curated = curatedCollections.find((col) => col.slug === slug);
  if (curated) {
    return {
      title: title || curated.title,
      description: curated.description,
      heroSummary: curated.heroSummary,
      photo: curated.photo,
      canonicalSlug: curated.canonicalSlug ?? curated.slug,
      kind: curated.slug === "all" ? ("all" as const) : ("curated" as const),
    };
  }

  return null;
}
