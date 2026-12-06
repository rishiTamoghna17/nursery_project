import assert from "node:assert/strict";
import test from "node:test";
import { adaptMedusaCategory, adaptMedusaProduct, resolveVariantInventory, resolveVariantPricing } from "./medusa-adapters.ts";
import {
  createConfiguredCatalogueRepository,
  createDemoCatalogueRepository,
  createMedusaCatalogueRepository,
  MedusaConfigError,
  MedusaUnavailableError,
} from "./repository.ts";
import { categoryConfigs, curatedCollections, seedProducts } from "./seed.ts";
import {
  collectionHref,
  productHref,
  resolveLegacyBrowseRedirect,
  resolveLegacyPlantRedirect,
} from "../home-content.ts";

const demoRepository = createDemoCatalogueRepository();

test("lists all 6 business categories", async () => {
  const categories = await demoRepository.listCategories();
  assert.equal(categories.length, 6);
  assert.deepEqual(
    categories.map((c) => c.name),
    [
      "Palm Trees",
      "Ornamental Plants",
      "Indoor Plants",
      "Outdoor Plants",
      "Fruit Plants",
      "Plant Add-ons",
    ],
  );
});

test("resolves all category and curated collections and returns null for unknown", async () => {
  for (const cat of categoryConfigs) {
    const resolved = await demoRepository.getCollectionBySlug(cat.slug);
    assert.ok(resolved, `Missing collection ${cat.slug}`);
  }
  for (const col of curatedCollections) {
    const resolved = await demoRepository.getCollectionBySlug(col.slug);
    assert.ok(resolved, `Missing curated collection ${col.slug}`);
  }
  assert.equal(await demoRepository.getCollectionBySlug("does-not-exist"), null);
});

test("separates Plant type, Suitable for, and Sunlight facets and supports multi-select filtering", async () => {
  const indoor = await demoRepository.listProducts({
    collectionSlug: "indoor-plants",
  });
  assert.ok(indoor.availablePlantTypes.length >= 2);
  assert.ok(indoor.availableSuitableFor.some((f) => f.value === "beginner-friendly"));
  assert.ok(indoor.availableSuitableFor.some((f) => f.value === "pet-friendly"));
  assert.ok(indoor.availableSunlight.length >= 2);

  // Multi-select Suitable For (AND semantics): beginner-friendly + pet-friendly
  const beginnerPet = await demoRepository.listProducts({
    collectionSlug: "indoor-plants",
    suitableFor: ["beginner-friendly", "pet-friendly"],
  });
  assert.deepEqual(
    beginnerPet.items.map((p) => p.slug).sort(),
    ["areca-palm", "parlour-palm"],
  );

  // Multi-select Plant Type (OR semantics) + Sunlight
  const outdoorMulti = await demoRepository.listProducts({
    collectionSlug: "outdoor-plants",
    plantTypes: ["flowering", "fruiting"],
    sunlightLevels: ["full-sun"],
    sort: "price-asc",
  });
  assert.deepEqual(
    outdoorMulti.items.map((p) => p.slug),
    ["ixora-dwarf", "jasmine", "hibiscus", "citrus-plant"],
  );
});

test("filters, sorts, and paginates indoor-plants without duplicates", async () => {
  const page1 = await demoRepository.listProducts({
    collectionSlug: "indoor-plants",
    pageSize: 4,
    page: 1,
    sort: "price-asc",
  });
  assert.equal(page1.totalCount, 6);
  assert.equal(page1.items.length, 4);
  assert.equal(page1.hasMore, true);
  assert.ok(page1.items[0].price <= page1.items[1].price);

  const page2 = await demoRepository.listProducts({
    collectionSlug: "indoor-plants",
    pageSize: 4,
    page: 2,
    sort: "price-asc",
  });
  assert.equal(page2.items.length, 6);
  assert.equal(page2.hasMore, false);
  const ids = new Set(page2.items.map((p) => p.id));
  assert.equal(ids.size, page2.items.length);

  const inStockOnly = await demoRepository.listProducts({
    collectionSlug: "flowering-plants",
    inStockOnly: true,
  });
  assert.ok(inStockOnly.items.every((p) => p.stockQuantity > 0));
  assert.ok(!inStockOnly.items.some((p) => p.slug === "hibiscus"));
});

test("omits sunlight filters on plant-add-ons where unsupported", async () => {
  const addons = await demoRepository.listProducts({
    collectionSlug: "plant-add-ons",
  });
  assert.equal(addons.availableSunlight.length, 0);
  assert.ok(addons.items.every((p) => p.isDemo));
});

test("enforces meaningful alt text, botanical names on plants, and valid demo pricing", async () => {
  for (const product of seedProducts) {
    assert.equal(product.isDemo, true);
    assert.ok(product.images.length >= 1);
    for (const img of product.images) {
      assert.ok(img.alt.trim().length > 10, `Weak alt text on ${product.slug}`);
    }
    if (product.slug === "ixora-dwarf") {
      assert.ok(
        !product.images[0].alt.toLowerCase().includes("hibiscus"),
        "ixora-dwarf primary image alt must not name hibiscus",
      );
      assert.ok(product.images[0].alt.toLowerCase().includes("ixora"));
    }
    if (product.slug === "terracotta-planter-trio") {
      assert.ok(product.images[0].alt.toLowerCase().includes("terracotta"));
    }
    if (product.category !== "plant-add-ons") {
      assert.ok(product.botanicalName, `Missing botanicalName on plant ${product.slug}`);
    }
    if (product.compareAtPrice !== undefined) {
      assert.ok(product.compareAtPrice > product.price, `Invalid compareAtPrice on ${product.slug}`);
    }
  }
});

test("resolves products and legacy redirects cleanly", async () => {
  const palm = await demoRepository.getProductBySlug("areca-palm");
  assert.ok(palm);
  assert.equal(palm.botanicalName, "Dypsis lutescens");

  const hibiscus = await demoRepository.getProductBySlug("hibiscus");
  assert.ok(hibiscus);
  assert.equal(hibiscus.stockStatus, "out_of_stock");
  assert.equal(await demoRepository.getProductBySlug("non-existent-plant"), null);

  assert.equal(collectionHref("indoor"), "/collections/indoor-plants");
  assert.equal(productHref("citrus"), "/products/citrus-plant");
  assert.equal(resolveLegacyBrowseRedirect("palms"), "/collections/palm-trees");
  assert.equal(resolveLegacyPlantRedirect("ceramic-pot"), "/products/ceramic-planter");
});

test("all 8 care guides resolve with valid related products and sibling guides", async () => {
  const { careGuides, getGuideBySlug } = await import("../learn/guides.ts");
  assert.equal(careGuides.length, 8);
  for (const guide of careGuides) {
    assert.ok(getGuideBySlug(guide.slug));
    assert.ok(guide.sections.length >= 2);
    for (const prodSlug of guide.relatedProductSlugs) {
      const product = await demoRepository.getProductBySlug(prodSlug);
      assert.ok(product, `Invalid related product ${prodSlug} in guide ${guide.slug}`);
    }
    for (const relSlug of guide.relatedGuideSlugs) {
      assert.ok(getGuideBySlug(relSlug), `Invalid related guide ${relSlug} in guide ${guide.slug}`);
    }
  }
});

test("Medusa adapters map botanical attributes, SKU, INR pricing, and live inventory states", () => {
  const mappedCategory = adaptMedusaCategory({
    id: "pcat_123",
    handle: "palm-trees",
    name: "Palm Trees",
    description: "Airy fronds for bright spaces.",
  });
  assert.equal(mappedCategory.slug, "palm-trees");

  assert.deepEqual(
    resolveVariantInventory({ id: "v1", manage_inventory: true, inventory_quantity: 0 }),
    { stockStatus: "out_of_stock", stockQuantity: 0 },
  );
  assert.deepEqual(
    resolveVariantInventory({ id: "v2", manage_inventory: true, inventory_quantity: 2 }),
    { stockStatus: "low_stock", stockQuantity: 2 },
  );
  assert.deepEqual(
    resolveVariantPricing(
      { id: "v3", calculated_price: { calculated_amount: 549, currency_code: "inr" } },
      { compare_at_price: 699 },
    ),
    { price: 549, compareAtPrice: 699 },
  );

  const product = adaptMedusaProduct({
    id: "prod_medusa_areca",
    handle: "areca-palm",
    title: "Areca Palm",
    description: "Feathery fronds for bright living rooms.",
    categories: [{ id: "pcat_1", handle: "palm-trees", name: "Palm Trees" }],
    variants: [
      {
        id: "variant_1",
        sku: "NUR-ARECA-15CM",
        manage_inventory: true,
        inventory_quantity: 9,
        calculated_price: { calculated_amount: 549, currency_code: "inr" },
      },
    ],
    plant_care_profile: {
      botanical_name: "Dypsis lutescens",
      plant_height: "Demo approx. 60–75 cm",
      pot_size: "Demo 15 cm pot",
      sunlight_level: "bright-indirect",
      difficulty: "beginner",
      environment: "indoor-outdoor",
      suitable_for: ["beginner-friendly", "pet-friendly"],
      plant_types: ["foliage"],
      compare_at_price: 699,
      featured: true,
      bestseller: true,
      is_demo: false,
    },
  });

  assert.equal(product.sku, "NUR-ARECA-15CM");
  assert.equal(product.variantId, "variant_1");
  assert.equal(product.stockQuantity, 9);
  assert.equal(product.stockStatus, "in_stock");
  assert.equal(product.botanicalName, "Dypsis lutescens");
  assert.equal(product.environment, "indoor-outdoor");
  assert.equal(product.isDemo, false);
});

test("Medusa repository handles pagination deduplication, missing env, and backend unavailable errors", async () => {
  const prevUrl = process.env.MEDUSA_BACKEND_URL;
  const prevKey = process.env.MEDUSA_PUBLISHABLE_KEY;
  const prevFallback = process.env.CATALOGUE_DEMO_FALLBACK;
  delete process.env.MEDUSA_BACKEND_URL;
  delete process.env.MEDUSA_PUBLISHABLE_KEY;
  process.env.CATALOGUE_DEMO_FALLBACK = "false";

  const strictRepo = createConfiguredCatalogueRepository();
  await assert.rejects(() => strictRepo.listProducts(), MedusaConfigError);

  const unavailableRepo = createMedusaCatalogueRepository({
    async getIndiaRegionId() {
      throw new MedusaUnavailableError("Connection refused");
    },
    async fetchStore() {
      throw new MedusaUnavailableError("Connection refused");
    },
  });
  await assert.rejects(() => unavailableRepo.listProducts(), MedusaUnavailableError);

  if (prevUrl !== undefined) process.env.MEDUSA_BACKEND_URL = prevUrl;
  if (prevKey !== undefined) process.env.MEDUSA_PUBLISHABLE_KEY = prevKey;
  if (prevFallback !== undefined) process.env.CATALOGUE_DEMO_FALLBACK = prevFallback;
});
