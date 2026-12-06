import {
  adaptMedusaCategory,
  adaptMedusaProduct,
  resolveCollectionHeroDefaults,
  type RawMedusaCategory,
  type RawMedusaCollection,
  type RawMedusaProduct,
} from "./medusa-adapters.ts";
import {
  createMedusaStoreClient,
  MedusaApiError,
  MedusaConfigError,
  type MedusaStoreClient,
  MedusaUnavailableError,
  readMedusaConfigFromEnv,
  shouldUseDemoFallback,
} from "./medusa-client.ts";
import {
  categoryConfigs,
  curatedCollections,
  legacyBrowseToSlug,
  legacyProductSlugToSlug,
  plantTypeLabels,
  seedProducts,
  suitableForLabels,
  sunlightLabels,
} from "./seed.ts";
import type {
  CatalogueQuery,
  CatalogueResult,
  CategoryConfig,
  CollectionViewInfo,
  FacetOption,
  PlantType,
  PriceRangeKey,
  Product,
  SearchResults,
  SuitableForTag,
  SunlightLevel,
} from "./types.ts";

export { MedusaApiError, MedusaConfigError, MedusaUnavailableError };

export interface CatalogueRepository {
  listCategories(): Promise<readonly CategoryConfig[]>;
  getCollectionBySlug(slug: string): Promise<CollectionViewInfo | null>;
  listProducts(query?: CatalogueQuery): Promise<CatalogueResult>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getRelatedProducts(product: Product, limit?: number): Promise<readonly Product[]>;
  searchCatalogue(query: string): Promise<SearchResults>;
}

const MEDUSA_PRODUCT_FIELDS =
  "*variants.calculated_price,+variants.inventory_quantity,+variants.manage_inventory,+variants.allow_backorder,+categories.*,+plant_care_profile.*";

function matchesPriceRange(price: number, range?: PriceRangeKey): boolean {
  if (!range || range === "all") return true;
  if (range === "under-350") return price < 350;
  if (range === "350-550") return price >= 350 && price <= 550;
  if (range === "above-550") return price > 550;
  return true;
}

function deduplicateById(items: readonly Product[]): readonly Product[] {
  const seen = new Set<string>();
  const unique: Product[] = [];
  for (const item of items) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      unique.push(item);
    }
  }
  return unique;
}

function sortProducts(items: readonly Product[], sort = "featured"): Product[] {
  const copy = [...items];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "featured":
    default:
      return copy.sort(
        (a, b) =>
          Number(b.bestseller) - Number(a.bestseller) ||
          Number(b.featured) - Number(a.featured) ||
          Number(b.stockQuantity > 0) - Number(a.stockQuantity > 0) ||
          a.name.localeCompare(b.name),
      );
  }
}

function evaluateCatalogueResult(
  baseItems: readonly Product[],
  query: CatalogueQuery,
): CatalogueResult {
  const uniqueBase = deduplicateById(baseItems);
  const q = query.q?.trim().toLowerCase() ?? "";

  const plantTypeCounts = new Map<PlantType, number>();
  const suitableCounts = new Map<SuitableForTag, number>();
  const sunlightCounts = new Map<SunlightLevel, number>();

  for (const product of uniqueBase) {
    for (const pType of product.plantTypes) {
      plantTypeCounts.set(pType, (plantTypeCounts.get(pType) ?? 0) + 1);
    }
    for (const trait of product.suitableFor) {
      suitableCounts.set(trait, (suitableCounts.get(trait) ?? 0) + 1);
    }
    if (product.sunlight) {
      sunlightCounts.set(product.sunlight, (sunlightCounts.get(product.sunlight) ?? 0) + 1);
    }
  }

  const availablePlantTypes: FacetOption<PlantType>[] = (Object.keys(plantTypeLabels) as PlantType[])
    .filter((key) => (plantTypeCounts.get(key) ?? 0) > 0)
    .map((key) => ({
      value: key,
      label: plantTypeLabels[key],
      count: plantTypeCounts.get(key) ?? 0,
    }));

  const availableSuitableFor: FacetOption<SuitableForTag>[] = (
    Object.keys(suitableForLabels) as SuitableForTag[]
  )
    .filter((key) => (suitableCounts.get(key) ?? 0) > 0)
    .map((key) => ({
      value: key,
      label: suitableForLabels[key],
      count: suitableCounts.get(key) ?? 0,
    }));

  const availableSunlight: FacetOption<SunlightLevel>[] = (
    Object.keys(sunlightLabels) as SunlightLevel[]
  )
    .filter((key) => (sunlightCounts.get(key) ?? 0) > 0)
    .map((key) => ({
      value: key,
      label: sunlightLabels[key],
      count: sunlightCounts.get(key) ?? 0,
    }));

  const plantTypesFilter = query.plantTypes ?? [];
  const suitableFilter = query.suitableFor ?? [];
  const sunlightFilter = query.sunlightLevels ?? [];

  const filtered = uniqueBase.filter((product) => {
    if (q) {
      const haystack = [
        product.name,
        product.botanicalName ?? "",
        product.shortDescription,
        product.description,
        product.sunlightLabel ?? "",
        ...product.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (!matchesPriceRange(product.price, query.priceRange)) return false;
    if (
      plantTypesFilter.length > 0 &&
      !plantTypesFilter.some((pt) => product.plantTypes.includes(pt))
    ) {
      return false;
    }
    if (
      suitableFilter.length > 0 &&
      !suitableFilter.every((trait) => product.suitableFor.includes(trait))
    ) {
      return false;
    }
    if (
      sunlightFilter.length > 0 &&
      (!product.sunlight || !sunlightFilter.includes(product.sunlight))
    ) {
      return false;
    }
    if (query.inStockOnly && product.stockQuantity <= 0) return false;
    return true;
  });

  const sorted = sortProducts(filtered, query.sort);
  const pageSize = Math.max(1, query.pageSize ?? 4);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(totalPages, Math.max(1, query.page ?? 1));
  const items = sorted.slice(0, page * pageSize);

  return {
    items,
    totalCount: uniqueBase.length,
    filteredCount: sorted.length,
    page,
    pageSize,
    totalPages,
    hasMore: items.length < sorted.length,
    availablePlantTypes,
    availableSuitableFor,
    availableSunlight,
  };
}

function resolveDemoCollectionProducts(slug?: string): readonly Product[] {
  if (!slug || slug === "all") return deduplicateById(seedProducts);
  const normalized = legacyBrowseToSlug[slug] ?? slug;

  const category = categoryConfigs.find((cat) => cat.slug === normalized);
  if (category) {
    return deduplicateById(seedProducts.filter((product) => product.categories.includes(category.slug)));
  }

  const curated = curatedCollections.find((col) => col.slug === normalized);
  if (curated) {
    if (!curated.productSlugs) return deduplicateById(seedProducts);
    const set = new Set(curated.productSlugs);
    return deduplicateById(seedProducts.filter((product) => set.has(product.slug)));
  }

  return [];
}

export function createDemoCatalogueRepository(): CatalogueRepository {
  return {
    async listCategories() {
      return categoryConfigs;
    },

    async getCollectionBySlug(slug: string): Promise<CollectionViewInfo | null> {
      const normalized = legacyBrowseToSlug[slug] ?? slug;

      const category = categoryConfigs.find((cat) => cat.slug === normalized);
      if (category) {
        return {
          slug: category.slug,
          canonicalSlug: category.slug,
          title: category.name,
          description: category.description,
          heroSummary: category.heroSummary,
          photo: category.photo,
          kind: "category",
        };
      }

      const curated = curatedCollections.find((col) => col.slug === normalized);
      if (curated) {
        return {
          slug: curated.slug,
          canonicalSlug: curated.canonicalSlug ?? curated.slug,
          title: curated.title,
          description: curated.description,
          heroSummary: curated.heroSummary,
          photo: curated.photo,
          kind: curated.slug === "all" ? "all" : "curated",
        };
      }

      return null;
    },

    async listProducts(query: CatalogueQuery = {}): Promise<CatalogueResult> {
      const baseItems = resolveDemoCollectionProducts(query.collectionSlug);
      return evaluateCatalogueResult(baseItems, query);
    },

    async getProductBySlug(slug: string): Promise<Product | null> {
      const normalized = legacyProductSlugToSlug[slug] ?? slug;
      return seedProducts.find((product) => product.slug === normalized || product.id === normalized) ?? null;
    },

    async getRelatedProducts(product: Product, limit = 4): Promise<readonly Product[]> {
      const sameCategory = seedProducts.filter(
        (candidate) =>
          candidate.id !== product.id &&
          candidate.categories.some((cat) => product.categories.includes(cat)),
      );
      const fallback = seedProducts.filter(
        (candidate) =>
          candidate.id !== product.id &&
          !sameCategory.some((matched) => matched.id === candidate.id),
      );
      return [...sameCategory, ...fallback].slice(0, limit);
    },

    async searchCatalogue(rawQuery: string): Promise<SearchResults> {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        return {
          products: [],
          categories: categoryConfigs,
          collections: curatedCollections.filter(
            (col) => col.slug === "indoor-edit" || col.slug === "balcony-in-bloom",
          ),
        };
      }

      const products = seedProducts.filter((product) =>
        `${product.name} ${product.botanicalName ?? ""} ${product.shortDescription} ${product.sunlightLabel ?? ""} ${product.tags.join(" ")}`
          .toLowerCase()
          .includes(q),
      );

      const categories = categoryConfigs.filter((cat) =>
        `${cat.name} ${cat.description} ${cat.legacyId}`.toLowerCase().includes(q),
      );

      const collections = curatedCollections.filter((col) =>
        `${col.title} ${col.description}`.toLowerCase().includes(q),
      );

      return { products, categories, collections };
    },
  };
}

export function createMedusaCatalogueRepository(client: MedusaStoreClient): CatalogueRepository {
  async function fetchAllMedusaProducts(extraQuery?: {
    category_id?: string[];
    collection_id?: string[];
  }): Promise<readonly Product[]> {
    const regionId = await client.getIndiaRegionId();
    const collected: RawMedusaProduct[] = [];
    const pageLimit = 100;
    let offset = 0;
    let totalCount = Infinity;

    while (offset < totalCount) {
      const response = await client.fetchStore<{
        products: RawMedusaProduct[];
        count?: number;
      }>("/store/products", {
        fields: MEDUSA_PRODUCT_FIELDS,
        region_id: regionId,
        limit: pageLimit,
        offset,
        category_id: extraQuery?.category_id,
        collection_id: extraQuery?.collection_id,
      });

      const batch = response.products ?? [];
      collected.push(...batch);
      totalCount = typeof response.count === "number" ? response.count : collected.length;
      if (batch.length < pageLimit) break;
      offset += batch.length;
    }

    return deduplicateById(collected.map(adaptMedusaProduct));
  }

  async function fetchCategoriesFromMedusa(): Promise<readonly RawMedusaCategory[]> {
    const res = await client.fetchStore<{ product_categories?: RawMedusaCategory[] }>(
      "/store/product-categories",
      {
        fields: "id,handle,name,description",
        limit: 50,
      },
    );
    return res.product_categories ?? [];
  }

  async function fetchCollectionsFromMedusa(): Promise<readonly RawMedusaCollection[]> {
    const res = await client.fetchStore<{ collections?: RawMedusaCollection[] }>(
      "/store/collections",
      {
        fields: "id,handle,title",
        limit: 50,
      },
    );
    return res.collections ?? [];
  }

  return {
    async listCategories() {
      const raw = await fetchCategoriesFromMedusa();
      if (raw.length === 0) return [];
      const orderIndex = new Map(categoryConfigs.map((c, idx) => [c.slug as string, idx]));
      return raw
        .map(adaptMedusaCategory)
        .sort(
          (a, b) =>
            (orderIndex.get(a.slug) ?? 99) - (orderIndex.get(b.slug) ?? 99) ||
            a.name.localeCompare(b.name),
        );
    },

    async getCollectionBySlug(slug: string): Promise<CollectionViewInfo | null> {
      const normalized = legacyBrowseToSlug[slug] ?? slug;

      if (normalized === "all") {
        const allDefaults = resolveCollectionHeroDefaults("all");
        return allDefaults
          ? { slug: "all", ...allDefaults }
          : null;
      }

      const [rawCategories, rawCollections] = await Promise.all([
        fetchCategoriesFromMedusa(),
        fetchCollectionsFromMedusa(),
      ]);

      const medusaCat = rawCategories.find((c) => c.handle === normalized);
      if (medusaCat) {
        const defaults = resolveCollectionHeroDefaults(medusaCat.handle, medusaCat.name);
        if (defaults) {
          return {
            slug: medusaCat.handle,
            canonicalSlug: medusaCat.handle,
            title: medusaCat.name,
            description: medusaCat.description?.trim() || defaults.description,
            heroSummary: defaults.heroSummary,
            photo: defaults.photo,
            kind: "category",
          };
        }
        const adapted = adaptMedusaCategory(medusaCat);
        return {
          slug: adapted.slug,
          canonicalSlug: adapted.slug,
          title: adapted.name,
          description: adapted.description,
          heroSummary: adapted.heroSummary,
          photo: adapted.photo,
          kind: "category",
        };
      }

      const medusaCol = rawCollections.find((c) => c.handle === normalized);
      if (medusaCol) {
        const defaults = resolveCollectionHeroDefaults(medusaCol.handle, medusaCol.title);
        if (defaults) {
          return { slug: medusaCol.handle, ...defaults };
        }
      }

      return null;
    },

    async listProducts(query: CatalogueQuery = {}): Promise<CatalogueResult> {
      const slug = query.collectionSlug;
      if (!slug || slug === "all") {
        const products = await fetchAllMedusaProducts();
        return evaluateCatalogueResult(products, query);
      }

      const normalized = legacyBrowseToSlug[slug] ?? slug;
      const [rawCategories, rawCollections] = await Promise.all([
        fetchCategoriesFromMedusa(),
        fetchCollectionsFromMedusa(),
      ]);

      const category = rawCategories.find((c) => c.handle === normalized);
      if (category) {
        const products = await fetchAllMedusaProducts({ category_id: [category.id] });
        return evaluateCatalogueResult(products, query);
      }

      const collection = rawCollections.find((c) => c.handle === normalized);
      if (collection) {
        const products = await fetchAllMedusaProducts({ collection_id: [collection.id] });
        return evaluateCatalogueResult(products, query);
      }

      return evaluateCatalogueResult([], query);
    },

    async getProductBySlug(slug: string): Promise<Product | null> {
      const normalized = legacyProductSlugToSlug[slug] ?? slug;
      const regionId = await client.getIndiaRegionId();

      const byHandle = await client.fetchStore<{ products?: RawMedusaProduct[] }>(
        "/store/products",
        {
          handle: normalized,
          fields: MEDUSA_PRODUCT_FIELDS,
          region_id: regionId,
          limit: 1,
        },
      );

      if (byHandle.products && byHandle.products.length > 0) {
        return adaptMedusaProduct(byHandle.products[0]);
      }

      if (normalized.startsWith("prod_")) {
        try {
          const byId = await client.fetchStore<{ product?: RawMedusaProduct }>(
            `/store/products/${encodeURIComponent(normalized)}`,
            {
              fields: MEDUSA_PRODUCT_FIELDS,
              region_id: regionId,
            },
          );
          if (byId.product) return adaptMedusaProduct(byId.product);
        } catch (error) {
          if (error instanceof MedusaApiError && error.status === 404) {
            return null;
          }
          throw error;
        }
      }

      return null;
    },

    async getRelatedProducts(product: Product, limit = 4): Promise<readonly Product[]> {
      const all = await fetchAllMedusaProducts();
      const sameCategory = all.filter(
        (candidate) =>
          candidate.id !== product.id &&
          candidate.categories.some((cat) => product.categories.includes(cat)),
      );
      const fallback = all.filter(
        (candidate) =>
          candidate.id !== product.id &&
          !sameCategory.some((matched) => matched.id === candidate.id),
      );
      return [...sameCategory, ...fallback].slice(0, limit);
    },

    async searchCatalogue(rawQuery: string): Promise<SearchResults> {
      const q = rawQuery.trim().toLowerCase();
      const categories = await this.listCategories();
      if (!q) {
        return {
          products: [],
          categories,
          collections: curatedCollections.filter(
            (col) => col.slug === "indoor-edit" || col.slug === "balcony-in-bloom",
          ),
        };
      }

      const allProducts = await fetchAllMedusaProducts();
      const products = allProducts.filter((product) =>
        `${product.name} ${product.botanicalName ?? ""} ${product.shortDescription} ${product.sunlightLabel ?? ""} ${product.tags.join(" ")}`
          .toLowerCase()
          .includes(q),
      );

      const matchingCategories = categories.filter((cat) =>
        `${cat.name} ${cat.description} ${cat.legacyId}`.toLowerCase().includes(q),
      );

      const collections = curatedCollections.filter((col) =>
        `${col.title} ${col.description}`.toLowerCase().includes(q),
      );

      return { products, categories: matchingCategories, collections };
    },
  };
}

export function createConfiguredCatalogueRepository(): CatalogueRepository {
  const demoRepo = createDemoCatalogueRepository();

  function withExplicitFallback<T>(fn: (repo: CatalogueRepository) => Promise<T>): Promise<T> {
    let medusaRepo: CatalogueRepository;
    try {
      const config = readMedusaConfigFromEnv();
      medusaRepo = createMedusaCatalogueRepository(createMedusaStoreClient(config));
    } catch (error) {
      if (shouldUseDemoFallback()) {
        return fn(demoRepo);
      }
      return Promise.reject(error);
    }

    return fn(medusaRepo).catch((error) => {
      if (shouldUseDemoFallback() && error instanceof MedusaUnavailableError) {
        return fn(demoRepo);
      }
      throw error;
    });
  }

  return {
    listCategories: () => withExplicitFallback((r) => r.listCategories()),
    getCollectionBySlug: (slug) => withExplicitFallback((r) => r.getCollectionBySlug(slug)),
    listProducts: (query) => withExplicitFallback((r) => r.listProducts(query)),
    getProductBySlug: (slug) => withExplicitFallback((r) => r.getProductBySlug(slug)),
    getRelatedProducts: (product, limit) =>
      withExplicitFallback((r) => r.getRelatedProducts(product, limit)),
    searchCatalogue: (query) => withExplicitFallback((r) => r.searchCatalogue(query)),
  };
}

export const catalogueRepository: CatalogueRepository = createConfiguredCatalogueRepository();
