export type Photo = Readonly<{
  src: string;
  alt: string;
  kind: "placeholder" | "approved";
  position?: string;
  label?: string;
}>;

export type CategorySlug =
  | "palm-trees"
  | "ornamental-plants"
  | "indoor-plants"
  | "outdoor-plants"
  | "fruit-plants"
  | "plant-add-ons";

export type CollectionSlug =
  | CategorySlug
  | "flowering-plants"
  | "indoor-edit"
  | "balcony-in-bloom"
  | "all";

export type SunlightLevel = "bright-indirect" | "full-sun" | "partial-sun" | "low-to-bright";
export type DifficultyLevel = "beginner" | "moderate";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type PlantType = "foliage" | "flowering" | "fruiting" | "trailing" | "planter";
export type SuitableForTag = "beginner-friendly" | "pet-friendly" | "balcony-friendly";

export type CategoryConfig = Readonly<{
  id: string;
  slug: CategorySlug;
  legacyId: string;
  name: string;
  description: string;
  heroSummary: string;
  photo: Photo;
}>;

export type CuratedCollectionConfig = Readonly<{
  id: string;
  slug: "indoor-edit" | "balcony-in-bloom" | "flowering-plants" | "all";
  title: string;
  description: string;
  heroSummary: string;
  photo: Photo;
  productSlugs?: readonly string[];
  canonicalSlug?: string;
}>;

export type CollectionViewInfo = Readonly<{
  slug: string;
  canonicalSlug: string;
  title: string;
  description: string;
  heroSummary: string;
  photo: Photo;
  kind: "category" | "curated" | "all";
}>;

export type Product = Readonly<{
  id: string;
  slug: string;
  name: string;
  botanicalName?: string;
  category: CategorySlug;
  categories: readonly CategorySlug[];
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  images: readonly Photo[];
  plantHeight?: string;
  potSize?: string;
  plantStage?: string;
  propagationMethod?: string;
  sunlight?: SunlightLevel;
  sunlightLabel?: string;
  watering?: string;
  soil?: string;
  fertiliser?: string;
  floweringSeason?: string;
  fruitingSeason?: string;
  difficulty?: DifficultyLevel;
  environment?: string;
  variantId?: string;
  sku?: string;
  stockStatus: StockStatus;
  stockQuantity: number;
  careGuideSlug?: string;
  careRecommendations: readonly string[];
  plantTypes: readonly PlantType[];
  suitableFor: readonly SuitableForTag[];
  tags: readonly string[];
  featured: boolean;
  bestseller: boolean;
  isDemo: boolean;
}>;

export type PlantId = Product["id"];

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";
export type PriceRangeKey = "all" | "under-350" | "350-550" | "above-550";

export type CatalogueQuery = Readonly<{
  collectionSlug?: string;
  q?: string;
  sort?: SortOption;
  priceRange?: PriceRangeKey;
  plantTypes?: readonly PlantType[];
  suitableFor?: readonly SuitableForTag[];
  sunlightLevels?: readonly SunlightLevel[];
  inStockOnly?: boolean;
  page?: number;
  pageSize?: number;
}>;

export type FacetOption<T extends string = string> = Readonly<{
  value: T;
  label: string;
  count: number;
}>;

export type CatalogueResult = Readonly<{
  items: readonly Product[];
  totalCount: number;
  filteredCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasMore: boolean;
  availablePlantTypes: readonly FacetOption<PlantType>[];
  availableSuitableFor: readonly FacetOption<SuitableForTag>[];
  availableSunlight: readonly FacetOption<SunlightLevel>[];
}>;

export type SearchResults = Readonly<{
  products: readonly Product[];
  categories: readonly CategoryConfig[];
  collections: readonly CuratedCollectionConfig[];
}>;
