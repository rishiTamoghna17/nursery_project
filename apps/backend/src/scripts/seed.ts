import type { ExecArgs } from "@medusajs/framework/types";
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductTagsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";
import type { PlantCareProfileInput } from "../lib/plant-care-validation";

type DemoCategorySeed = {
  handle: string;
  name: string;
  description: string;
};

type DemoProductSeed = {
  handle: string;
  title: string;
  subtitle: string;
  description: string;
  categoryHandles: string[];
  collectionHandle?: string;
  variantTitle: string;
  sku: string;
  priceInr: number;
  stockQuantity: number;
  imageFiles: string[];
  tags: string[];
  plantCare: PlantCareProfileInput;
};

const CATEGORIES: DemoCategorySeed[] = [
  { handle: "palm-trees", name: "Palm Trees", description: "Airy fronds for bright spaces." },
  {
    handle: "ornamental-plants",
    name: "Ornamental Plants",
    description: "Flowering colour and lush garden texture.",
  },
  { handle: "indoor-plants", name: "Indoor Plants", description: "Foliage for rooms and shelves." },
  {
    handle: "outdoor-plants",
    name: "Outdoor Plants",
    description: "Greenery for balconies and patios.",
  },
  { handle: "fruit-plants", name: "Fruit Plants", description: "Fruit-bearing plants for sunny spots." },
  {
    handle: "plant-add-ons",
    name: "Plant Add-ons",
    description: "Pots and other planting essentials.",
  },
];

const COLLECTIONS = [
  { title: "The Indoor Edit", handle: "indoor-edit" },
  { title: "A Balcony in Bloom", handle: "balcony-in-bloom" },
];

const PRODUCTS: DemoProductSeed[] = [
  {
    handle: "areca-palm",
    title: "Areca Palm",
    subtitle: "Dypsis lutescens (Demo)",
    description:
      "A multi-stem palm prized for arching, airy fronds that soften bright living rooms and sheltered verandas. Thrives when rotated occasionally for even light and watered once the top inch of potting mix feels dry.",
    categoryHandles: ["palm-trees", "indoor-plants"],
    collectionHandle: "indoor-edit",
    variantTitle: "15 cm Nursery Pot (Demo 60–75 cm)",
    sku: "NUR-ARECA-15CM",
    priceInr: 549,
    stockQuantity: 5,
    imageFiles: ["palms.webp", "greenhouse.webp", "add-ons.webp"],
    tags: ["foliage", "beginner-friendly", "pet-friendly"],
    plantCare: {
      botanical_name: "Dypsis lutescens",
      short_description: "Feathery fronds for a bright corner.",
      plant_height: "Demo approx. 60–75 cm (including nursery pot)",
      pot_size: "Demo 15 cm (6 in) nursery pot",
      plant_stage: "Established multi-stem nursery plant",
      propagation_method: "Clump division / nursery-raised seed",
      sunlight_level: "bright-indirect",
      sunlight_label: "Bright, indirect light (tolerates gentle morning sun)",
      watering: "Water thoroughly when the top 2–3 cm of mix dries; never leave standing in saucer water.",
      soil: "Well-draining coco-peat, garden loam, and perlite blend.",
      fertiliser: "Balanced diluted liquid feed once a month during warm growing months.",
      difficulty: "beginner",
      environment: "indoor-outdoor",
      care_guide_slug: "light",
      care_recommendations: [
        "Keep away from harsh midday afternoon glare behind glass to prevent tip browning.",
        "Wipe fronds gently with a damp cloth every few weeks so dust does not block light.",
        "Allow excess water to drain completely before returning to a decorative cover pot.",
      ],
      plant_types: ["foliage"],
      suitable_for: ["beginner-friendly", "pet-friendly"],
      compare_at_price: 699,
      featured: true,
      bestseller: true,
      is_demo: true,
    },
  },
  {
    handle: "snake-plant",
    title: "Snake Plant",
    subtitle: "Dracaena trifasciata (Demo)",
    description:
      "Architectural sword-shaped leaves suited to bedrooms, study desks, and lower-light corners. Handles missed waterings far better than soggy soil.",
    categoryHandles: ["indoor-plants"],
    collectionHandle: "indoor-edit",
    variantTitle: "13 cm Nursery Pot (Demo 35–45 cm)",
    sku: "NUR-SNAKE-13CM",
    priceInr: 349,
    stockQuantity: 4,
    imageFiles: ["snake.webp", "indoor.webp"],
    tags: ["foliage", "beginner-friendly"],
    plantCare: {
      botanical_name: "Dracaena trifasciata",
      short_description: "Upright leaves with green striping.",
      plant_height: "Demo approx. 35–45 cm",
      pot_size: "Demo 13 cm (5 in) nursery pot",
      plant_stage: "Established offset division",
      propagation_method: "Rhizome division",
      sunlight_level: "low-to-bright",
      sunlight_label: "Low to bright indirect light",
      watering: "Let potting mix dry out nearly completely between waterings—often every 10–14 days indoors.",
      soil: "Gritty, fast-draining succulent/cactus mix with coarse sand or perlite.",
      fertiliser: "Light half-strength feed once in spring and once mid-monsoon.",
      difficulty: "beginner",
      environment: "indoor",
      care_guide_slug: "water",
      care_recommendations: [
        "Avoid watering directly into the centre rosette where trapped moisture can cause rot.",
        "Use a pot with a generous drainage hole.",
      ],
      plant_types: ["foliage"],
      suitable_for: ["beginner-friendly"],
      featured: true,
      bestseller: true,
      is_demo: true,
    },
  },
  {
    handle: "golden-pothos",
    title: "Golden Pothos",
    subtitle: "Epipremnum aureum (Demo)",
    description:
      "Fast-growing heart-shaped vines flecked with warm cream and gold variegation. Trails cleanly from bookshelves or climbs a simple coir pole.",
    categoryHandles: ["indoor-plants"],
    collectionHandle: "indoor-edit",
    variantTitle: "13 cm Nursery Pot (Demo 25–35 cm)",
    sku: "NUR-POTHOS-13CM",
    priceInr: 299,
    stockQuantity: 6,
    imageFiles: ["pothos.webp", "add-ons.webp"],
    tags: ["foliage", "trailing", "beginner-friendly"],
    plantCare: {
      botanical_name: "Epipremnum aureum",
      short_description: "Trailing leaves for a shelf or hanging pot.",
      plant_height: "Demo trailing vines 25–35 cm",
      pot_size: "Demo 13 cm (5 in) nursery pot",
      plant_stage: "Rooted multi-vine pot",
      propagation_method: "Stem node cuttings",
      sunlight_level: "bright-indirect",
      sunlight_label: "Bright, indirect light (keeps golden variegation crisp)",
      watering: "Water when the top 3 cm of mix feels dry and leaves slightly soften.",
      soil: "Light, airy coco-peat and compost mix with good aeration.",
      fertiliser: "Monthly balanced houseplant feed during active spring and monsoon growth.",
      difficulty: "beginner",
      environment: "indoor",
      care_guide_slug: "light",
      care_recommendations: [
        "Pinch back leggy tips just above a leaf node to encourage fuller branching.",
        "Move closer to a bright window if new leaves turn solid green.",
      ],
      plant_types: ["foliage", "trailing"],
      suitable_for: ["beginner-friendly"],
      compare_at_price: 399,
      featured: true,
      bestseller: true,
      is_demo: true,
    },
  },
  {
    handle: "hibiscus",
    title: "Hibiscus",
    subtitle: "Hibiscus rosa-sinensis (Demo)",
    description:
      "Classic tropical flowering shrub prized for large, velvety coral-red blooms and glossy dark foliage. Needs direct outdoor sun to bud consistently.",
    categoryHandles: ["ornamental-plants", "outdoor-plants"],
    collectionHandle: "balcony-in-bloom",
    variantTitle: "18 cm Nursery Pot (Demo 45–60 cm)",
    sku: "NUR-HIBISCUS-18CM",
    priceInr: 449,
    stockQuantity: 0,
    imageFiles: ["ornamental.webp", "outdoor.webp"],
    tags: ["flowering", "balcony-friendly"],
    plantCare: {
      botanical_name: "Hibiscus rosa-sinensis",
      short_description: "Coral flowers for a sunny patio.",
      plant_height: "Demo approx. 45–60 cm",
      pot_size: "Demo 18 cm (7 in) grow bag / nursery pot",
      plant_stage: "Flowering-age woody shrub",
      propagation_method: "Semi-hardwood stem cutting",
      sunlight_level: "full-sun",
      sunlight_label: "Full sun (at least 5–6 hours of direct sunlight daily)",
      watering: "Keep evenly moist in warm weather without waterlogging the roots.",
      soil: "Rich, slightly acidic, well-draining garden mix with organic compost.",
      fertiliser: "Potassium-rich organic compost or bloom feed every 3–4 weeks in growing season.",
      flowering_season: "Year-round in warm sun (heaviest spring through monsoon)",
      difficulty: "moderate",
      environment: "outdoor",
      care_guide_slug: "pot",
      care_recommendations: [
        "Inspect undersides of new buds regularly for mealybugs or aphids.",
        "Prune lightly after heavy flowering flushes to maintain a compact canopy.",
      ],
      plant_types: ["flowering"],
      suitable_for: ["balcony-friendly"],
      featured: true,
      bestseller: true,
      is_demo: true,
    },
  },
  {
    handle: "jasmine",
    title: "Jasmine",
    subtitle: "Jasminum sambac (Demo)",
    description:
      "Fragrant white star-shaped blossoms opening through evening air on twining green stems. Ideal beside a sunny balcony railing or small trellis.",
    categoryHandles: ["ornamental-plants", "outdoor-plants"],
    collectionHandle: "balcony-in-bloom",
    variantTitle: "15 cm Nursery Pot (Demo 40–55 cm)",
    sku: "NUR-JASMINE-15CM",
    priceInr: 399,
    stockQuantity: 3,
    imageFiles: ["outdoor.webp", "ornamental.webp"],
    tags: ["flowering", "trailing", "balcony-friendly", "beginner-friendly"],
    plantCare: {
      botanical_name: "Jasminum sambac",
      short_description: "A flowering vine for a sheltered balcony.",
      plant_height: "Demo approx. 40–55 cm",
      pot_size: "Demo 15 cm (6 in) nursery pot",
      plant_stage: "Young trained climber",
      propagation_method: "Layering / stem cutting",
      sunlight_level: "full-sun",
      sunlight_label: "Full sun to bright morning sun",
      watering: "Water regularly as the topsoil dries during active blooming.",
      soil: "Fertile, well-draining loamy mix enriched with vermicompost.",
      fertiliser: "Top-dress with aged compost before spring and prune spent tips after blooms fade.",
      flowering_season: "Spring through late monsoon",
      difficulty: "beginner",
      environment: "balcony",
      care_guide_slug: "light",
      care_recommendations: [
        "Provide a light bamboo hoop or railing support for climbing stems.",
        "Deadhead spent flowers promptly to encourage fresh buds.",
      ],
      plant_types: ["flowering", "trailing"],
      suitable_for: ["beginner-friendly", "balcony-friendly"],
      featured: true,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "citrus-plant",
    title: "Citrus Plant",
    subtitle: "Citrus × microcarpa (Demo)",
    description:
      "Compact calamondin-style patio citrus grown for scented white blossoms, glossy leaves, and tangy small fruits in sunny terrace pots.",
    categoryHandles: ["fruit-plants", "outdoor-plants"],
    variantTitle: "20 cm Nursery Pot (Demo 55–70 cm)",
    sku: "NUR-CITRUS-20CM",
    priceInr: 649,
    stockQuantity: 2,
    imageFiles: ["fruit.webp", "outdoor.webp"],
    tags: ["fruiting", "balcony-friendly"],
    plantCare: {
      botanical_name: "Citrus × microcarpa",
      short_description: "Glossy foliage and fragrant blossoms.",
      plant_height: "Demo approx. 55–70 cm",
      pot_size: "Demo 20 cm (8 in) nursery pot",
      plant_stage: "Grafted fruiting-age sapling",
      propagation_method: "Grafted onto hardy citrus rootstock",
      sunlight_level: "full-sun",
      sunlight_label: "Full sun (6+ hours direct sun daily)",
      watering: "Deep watering once the top 4 cm of soil dries; avoid soggy roots.",
      soil: "Coarse, fast-draining loamy soil with compost and sand.",
      fertiliser: "Citrus-appropriate micronutrient and organic compost feed every 4–6 weeks.",
      fruiting_season: "Seasonal fruiting in warm sun after flowering",
      difficulty: "moderate",
      environment: "outdoor",
      care_guide_slug: "pot",
      care_recommendations: [
        "Repot into a heavy terracotta or breathable 12–14 inch planter with clear drainage.",
        "Pinch off suckers emerging below the graft union.",
      ],
      plant_types: ["fruiting"],
      suitable_for: ["balcony-friendly"],
      compare_at_price: 799,
      featured: true,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "ceramic-planter",
    title: "Ceramic Planter",
    subtitle: "Hand-thrown stoneware cover pot (Demo)",
    description:
      "Hand-thrown stoneware-style cover pot in a muted speckle glaze, sized to drop in standard 5-to-6 inch nursery grow pots cleanly without repotting stress.",
    categoryHandles: ["plant-add-ons"],
    collectionHandle: "balcony-in-bloom",
    variantTitle: "16 cm × 15 cm Speckled Stoneware",
    sku: "NUR-CERAMIC-16CM",
    priceInr: 299,
    stockQuantity: 8,
    imageFiles: ["add-ons.webp", "palms.webp"],
    tags: ["planter", "beginner-friendly"],
    plantCare: {
      short_description: "A simple neutral cover pot.",
      pot_size: "Demo 16 cm outer diameter × 15 cm height (no drainage hole — cover pot)",
      plant_stage: "Ready-to-use home planter",
      environment: "universal",
      care_recommendations: [
        "Lift out the inner plastic nursery pot to water in the sink and drain thoroughly.",
        "Empty any stray moisture collected at the base before placing the plant back inside.",
      ],
      plant_types: ["planter"],
      suitable_for: ["beginner-friendly"],
      featured: false,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "boston-fern",
    title: "Boston Fern",
    subtitle: "Nephrolepis exaltata (Demo)",
    description:
      "Lush arching fronds that thrive in bright, filtered shade, humid bathrooms, or shaded veranda ledges where harsh direct sun does not reach.",
    categoryHandles: ["indoor-plants", "outdoor-plants"],
    variantTitle: "15 cm Nursery Pot (Demo 30–40 cm spread)",
    sku: "NUR-FERN-15CM",
    priceInr: 429,
    stockQuantity: 5,
    imageFiles: ["fern.webp", "greenhouse.webp"],
    tags: ["foliage", "trailing", "pet-friendly", "balcony-friendly"],
    plantCare: {
      botanical_name: "Nephrolepis exaltata",
      short_description: "Soft, cascading green fronds for shaded spots.",
      plant_height: "Demo approx. 30–40 cm spread",
      pot_size: "Demo 15 cm (6 in) hanging / tabletop pot",
      plant_stage: "Full nursery clump",
      propagation_method: "Crown division",
      sunlight_level: "bright-indirect",
      sunlight_label: "Bright, filtered shade or indirect morning light",
      watering: "Keep potting mix evenly damp—never bone-dry or waterlogged.",
      soil: "Moisture-retentive coco-peat and leaf-mould mix with perlite.",
      fertiliser: "Gentle quarter-strength liquid feed every 4–6 weeks in spring and monsoon.",
      difficulty: "moderate",
      environment: "indoor-outdoor",
      care_guide_slug: "water",
      care_recommendations: [
        "Keep away from dry AC vents or hot afternoon sun.",
        "Trim older brown fronds cleanly at the base to encourage fresh fiddleheads.",
      ],
      plant_types: ["foliage", "trailing"],
      suitable_for: ["pet-friendly", "balcony-friendly"],
      compare_at_price: 499,
      featured: false,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "monstera-deliciosa",
    title: "Monstera Deliciosa",
    subtitle: "Monstera deliciosa (Demo)",
    description:
      "Iconic fenestrated tropical climber that anchors bright living rooms. Produces deeper leaf splits as it matures in bright indirect light with gentle moss-pole support.",
    categoryHandles: ["indoor-plants"],
    collectionHandle: "indoor-edit",
    variantTitle: "18 cm Nursery Pot (Demo 50–65 cm)",
    sku: "NUR-MONSTERA-18CM",
    priceInr: 799,
    stockQuantity: 4,
    imageFiles: ["indoor.webp", "greenhouse.webp"],
    tags: ["foliage", "beginner-friendly"],
    plantCare: {
      botanical_name: "Monstera deliciosa",
      short_description: "Broad split leaves with bold architectural presence.",
      plant_height: "Demo approx. 50–65 cm",
      pot_size: "Demo 18 cm (7 in) nursery pot",
      plant_stage: "Young fenestrated specimen",
      propagation_method: "Node stem cutting",
      sunlight_level: "bright-indirect",
      sunlight_label: "Bright, indirect light",
      watering: "Water thoroughly when the top 3–4 cm of chunky mix feels dry.",
      soil: "Chunky aroid mix with bark, coco-chips, perlite, and compost.",
      fertiliser: "Balanced foliage liquid feed monthly during active growth.",
      difficulty: "beginner",
      environment: "indoor",
      care_guide_slug: "light",
      care_recommendations: [
        "Give leaves gentle support on a moss stick once aerial roots appear.",
        "Dust broad leaf blades regularly so light absorption stays high.",
      ],
      plant_types: ["foliage"],
      suitable_for: ["beginner-friendly"],
      compare_at_price: 999,
      featured: true,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "parlour-palm",
    title: "Parlour Palm",
    subtitle: "Chamaedorea elegans (Demo)",
    description:
      "A slower-growing, compact palm well suited to desks, side tables, and bright bedrooms where a full-sized Areca would quickly outgrow the corner.",
    categoryHandles: ["palm-trees", "indoor-plants"],
    variantTitle: "13 cm Nursery Pot (Demo 35–45 cm)",
    sku: "NUR-PARLOUR-13CM",
    priceInr: 499,
    stockQuantity: 7,
    imageFiles: ["palms.webp", "indoor.webp"],
    tags: ["foliage", "beginner-friendly", "pet-friendly"],
    plantCare: {
      botanical_name: "Chamaedorea elegans",
      short_description: "Compact tabletop palm for smaller shelves.",
      plant_height: "Demo approx. 35–45 cm",
      pot_size: "Demo 13 cm (5 in) nursery pot",
      plant_stage: "Compact multi-stem clump",
      propagation_method: "Nursery seed",
      sunlight_level: "low-to-bright",
      sunlight_label: "Medium to bright indirect light",
      watering: "Water when the top 2 cm of potting mix dries.",
      soil: "Light, well-draining houseplant mix.",
      fertiliser: "Diluted liquid feed every 6 weeks during spring and summer.",
      difficulty: "beginner",
      environment: "indoor",
      care_guide_slug: "light",
      care_recommendations: [
        "Adapts well to apartments without strong direct sun.",
        "Avoid repotting too often; parlour palms prefer snug roots.",
      ],
      plant_types: ["foliage"],
      suitable_for: ["beginner-friendly", "pet-friendly"],
      featured: false,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "ixora-dwarf",
    title: "Ixora Dwarf",
    subtitle: "Ixora coccinea (Demo)",
    description:
      "Hardy evergreen flowering shrub producing dense domed clusters of coral blossoms across warm months on sunny balconies and border beds.",
    categoryHandles: ["ornamental-plants", "outdoor-plants"],
    collectionHandle: "balcony-in-bloom",
    variantTitle: "15 cm Nursery Pot (Demo 30–40 cm)",
    sku: "NUR-IXORA-15CM",
    priceInr: 329,
    stockQuantity: 5,
    imageFiles: ["ornamental.webp", "outdoor.webp"],
    tags: ["flowering", "balcony-friendly", "beginner-friendly"],
    plantCare: {
      botanical_name: "Ixora coccinea",
      short_description: "Compact clusters of warm coral-red blossoms.",
      plant_height: "Demo approx. 30–40 cm",
      pot_size: "Demo 15 cm (6 in) nursery pot",
      plant_stage: "Compact budding shrub",
      propagation_method: "Terminal stem cutting",
      sunlight_level: "full-sun",
      sunlight_label: "Full sun (4–6 hours direct sun)",
      watering: "Water deeply when the top 2 cm dries; thrives on consistent moisture.",
      soil: "Slightly acidic, well-draining garden compost mix.",
      fertiliser: "Organic compost top-dressing every month during active bloom.",
      flowering_season: "Warm spring through monsoon",
      difficulty: "beginner",
      environment: "balcony",
      care_guide_slug: "pot",
      care_recommendations: [
        "Keep in an open sunny spot for denser flower clusters.",
        "Lightly pinch spent flower heads to encourage compact side shoots.",
      ],
      plant_types: ["flowering"],
      suitable_for: ["beginner-friendly", "balcony-friendly"],
      featured: false,
      bestseller: false,
      is_demo: true,
    },
  },
  {
    handle: "terracotta-planter-trio",
    title: "Terracotta Planter Trio",
    subtitle: "Breathable clay planter set (Demo)",
    description:
      "Porous unglazed clay planters that let roots breathe and evaporate excess moisture naturally—especially helpful for succulents, citrus, and over-watered balconies.",
    categoryHandles: ["plant-add-ons"],
    variantTitle: "12 cm / 15 cm / 18 cm Clay Set",
    sku: "NUR-TERRA-TRIO",
    priceInr: 599,
    stockQuantity: 6,
    imageFiles: ["add-ons.webp", "snake.webp"],
    tags: ["planter", "balcony-friendly", "beginner-friendly"],
    plantCare: {
      short_description: "Set of three breathable clay planters with drainage.",
      pot_size: "Demo set: 12 cm, 15 cm, and 18 cm diameters with base drainage holes",
      plant_stage: "Ready-to-plant clay set",
      environment: "universal",
      care_recommendations: [
        "Soak new terracotta pots in water for 30 minutes before potting so dry clay does not draw moisture from fresh mix.",
        "Pair with a clay saucer on indoor wooden surfaces.",
      ],
      plant_types: ["planter"],
      suitable_for: ["beginner-friendly", "balcony-friendly"],
      compare_at_price: 749,
      featured: false,
      bestseller: false,
      is_demo: true,
    },
  },
];

export default async function seedNurseryCatalogue({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const fulfillmentService = container.resolve(ModuleRegistrationName.FULFILLMENT);
  const imageBaseUrl = (process.env.STOREFRONT_IMAGE_BASE_URL || "http://localhost:3000").replace(
    /\/+$/,
    "",
  );

  // 1. Sales Channel
  const { data: existingChannels } = await query.graph({
    entity: "sales_channel",
    fields: ["id", "name"],
  });
  let salesChannel: { id: string; name: string } | undefined =
    existingChannels.find((c) => c.name === "Online Nursery Storefront") ?? existingChannels[0];
  if (!salesChannel) {
    const { result } = await createSalesChannelsWorkflow(container).run({
      input: {
        salesChannelsData: [
          {
            name: "Online Nursery Storefront",
            description: "Direct-to-consumer nursery website sales channel",
          },
        ],
      },
    });
    salesChannel = result[0];
    logger.info(`Created sales channel "${salesChannel.name}" (${salesChannel.id})`);
  }

  // 2. India Region & Tax Region
  const { data: existingRegions } = await query.graph({
    entity: "region",
    fields: ["id", "name", "currency_code"],
  });
  const foundRegion = existingRegions.find((r) => r.currency_code === "inr");
  let indiaRegion: { id: string; currency_code?: string | null } = foundRegion
    ? { id: foundRegion.id as string, currency_code: foundRegion.currency_code }
    : { id: "" };
  if (!foundRegion) {
    const { result } = await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: "India",
            currency_code: "inr",
            countries: ["in"],
            payment_providers: ["pp_system_default"],
          },
        ],
      },
    });
    indiaRegion = { id: result[0].id, currency_code: result[0].currency_code };
    await createTaxRegionsWorkflow(container).run({
      input: [{ country_code: "in", provider_id: "tp_system" }],
    });
    logger.info(`Created India (INR) region (${indiaRegion.id})`);
  }

  // 3. Store & INR Currency
  const { data: existingStores } = await query.graph({
    entity: "store",
    fields: ["id", "name"],
  });
  if (existingStores.length === 0) {
    await createStoresWorkflow(container).run({
      input: {
        stores: [
          {
            name: "Nursery Storefront",
            supported_currencies: [{ currency_code: "inr", is_default: true }],
            default_sales_channel_id: salesChannel.id,
            default_region_id: indiaRegion.id,
          },
        ],
      },
    });
    logger.info("Created store configured with INR default currency.");
  } else {
    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: existingStores[0].id },
        update: {
          name: "Nursery Storefront",
          supported_currencies: [{ currency_code: "inr", is_default: true }],
          default_sales_channel_id: salesChannel.id,
          default_region_id: indiaRegion.id,
        },
      },
    });
    logger.info("Updated store with INR default currency and India default region.");
  }

  // 4. Publishable API Key
  const { data: existingKeys } = await query.graph({
    entity: "api_key",
    fields: ["id", "token", "title", "type", "sales_channels.id"],
    filters: { type: "publishable" },
  });
  let publishableKey = existingKeys[0] as
    | { id: string; token?: string; title?: string; sales_channels?: Array<{ id?: string }> }
    | undefined;
  if (!publishableKey) {
    const { result } = await createApiKeysWorkflow(container).run({
      input: {
        api_keys: [
          {
            title: "Nursery Storefront Key",
            type: "publishable",
            created_by: "nursery-seed",
          },
        ],
      },
    });
    publishableKey = result[0];
  }
  const hasChannelLink = publishableKey.sales_channels?.some((ch) => ch.id === salesChannel.id);
  if (!hasChannelLink) {
    await linkSalesChannelsToApiKeyWorkflow(container).run({
      input: {
        id: publishableKey.id,
        add: [salesChannel.id],
      },
    });
    logger.info(`Linked publishable key "${publishableKey.title}" to "${salesChannel.name}"`);
  }

  // 5. Stock Location ("Nursery Main Greenhouse") linked to Sales Channel & Shipping
  const { data: existingLocations } = await query.graph({
    entity: "stock_location",
    fields: ["id", "name"],
  });
  const foundLocation =
    existingLocations.find((loc) => loc.name === "Nursery Main Greenhouse") ?? existingLocations[0];
  let stockLocation: { id: string; name: string } = foundLocation
    ? { id: foundLocation.id as string, name: foundLocation.name as string }
    : { id: "", name: "" };
  if (!foundLocation) {
    const { result } = await createStockLocationsWorkflow(container).run({
      input: {
        locations: [
          {
            name: "Nursery Main Greenhouse",
            address: {
              address_1: "Pending owner nursery address",
              city: "Bengaluru",
              country_code: "IN",
            },
          },
        ],
      },
    });
    stockLocation = { id: result[0].id, name: result[0].name };

    await linkSalesChannelsToStockLocationWorkflow(container).run({
      input: {
        id: stockLocation.id,
        add: [salesChannel.id],
      },
    });

    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
    });

    const { data: shippingProfiles } = await query.graph({
      entity: "shipping_profile",
      fields: ["id"],
    });
    const shippingProfile = shippingProfiles[0];

    const fulfillmentSet = await fulfillmentService.createFulfillmentSets({
      name: "India Live-Plant Dispatch",
      type: "shipping",
      service_zones: [
        {
          name: "India",
          geo_zones: [{ country_code: "in", type: "country" }],
        },
      ],
    });

    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: fulfillmentSet.id },
    });

    if (shippingProfile) {
      await createShippingOptionsWorkflow(container).run({
        input: [
          {
            name: "Standard Courier Placeholder",
            price_type: "flat",
            provider_id: "manual_manual",
            service_zone_id: fulfillmentSet.service_zones[0].id,
            shipping_profile_id: shippingProfile.id,
            type: {
              label: "Standard",
              description: "Shipping rules await Shipmozo & owner confirmation",
              code: "standard",
            },
            prices: [
              { currency_code: "inr", amount: 0 },
              { region_id: indiaRegion.id, amount: 0 },
            ],
            rules: [
              { attribute: "enabled_in_store", value: "true", operator: "eq" },
              { attribute: "is_return", value: "false", operator: "eq" },
            ],
          },
        ],
      });
    }
    logger.info(`Created stock location "${stockLocation.name}" (${stockLocation.id})`);
  }

  // 6. Categories
  const { data: existingCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle", "name"],
  });
  const missingCategories = CATEGORIES.filter(
    (cat) => !existingCategories.some((existing) => existing.handle === cat.handle),
  );
  if (missingCategories.length > 0) {
    await createProductCategoriesWorkflow(container).run({
      input: {
        product_categories: missingCategories.map((cat) => ({
          name: cat.name,
          handle: cat.handle,
          description: cat.description,
          is_active: true,
        })),
      },
    });
  }
  const { data: allCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle", "name"],
  });
  const categoryByHandle = new Map(allCategories.map((cat) => [cat.handle as string, cat.id as string]));

  // 7. Collections
  const { data: existingCollections } = await query.graph({
    entity: "product_collection",
    fields: ["id", "handle", "title"],
  });
  const missingCollections = COLLECTIONS.filter(
    (col) => !existingCollections.some((existing) => existing.handle === col.handle),
  );
  if (missingCollections.length > 0) {
    await createCollectionsWorkflow(container).run({
      input: { collections: missingCollections },
    });
  }
  const { data: allCollections } = await query.graph({
    entity: "product_collection",
    fields: ["id", "handle", "title"],
  });
  const collectionByHandle = new Map(allCollections.map((col) => [col.handle as string, col.id as string]));

  // 8. Tags
  const uniqueTags = Array.from(new Set(PRODUCTS.flatMap((p) => p.tags)));
  const { data: existingTags } = await query.graph({
    entity: "product_tag",
    fields: ["id", "value"],
  });
  const missingTags = uniqueTags.filter(
    (val) => !existingTags.some((existing) => existing.value === val),
  );
  if (missingTags.length > 0) {
    await createProductTagsWorkflow(container).run({
      input: { product_tags: missingTags.map((value) => ({ value })) },
    });
  }
  const { data: allTags } = await query.graph({
    entity: "product_tag",
    fields: ["id", "value"],
  });
  const tagByValue = new Map(allTags.map((tag) => [tag.value as string, tag.id as string]));

  // 9. Shipping profile & existing product handles
  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  });
  const shippingProfileId = shippingProfiles[0]?.id as string | undefined;

  const { data: existingProducts } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
  });
  const existingHandles = new Set(existingProducts.map((p) => p.handle as string));

  // 10. Create missing nursery development products one-by-one so workflow hook links plantCareProfile
  for (const item of PRODUCTS) {
    if (existingHandles.has(item.handle)) {
      continue;
    }

    const categoryIds = item.categoryHandles
      .map((handle) => categoryByHandle.get(handle))
      .filter((id): id is string => Boolean(id));
    const tagIds = item.tags
      .map((val) => tagByValue.get(val))
      .filter((id): id is string => Boolean(id));
    const collectionId = item.collectionHandle
      ? collectionByHandle.get(item.collectionHandle)
      : undefined;

    const { result: created } = await createProductsWorkflow(container).run({
      input: {
        products: [
          {
            title: item.title,
            handle: item.handle,
            subtitle: item.subtitle,
            description: item.description,
            status: ProductStatus.PUBLISHED,
            shipping_profile_id: shippingProfileId,
            thumbnail: `${imageBaseUrl}/botanical/${item.imageFiles[0]}`,
            images: item.imageFiles.map((file) => ({
              url: `${imageBaseUrl}/botanical/${file}`,
            })),
            category_ids: categoryIds,
            collection_id: collectionId,
            tag_ids: tagIds,
            sales_channels: [{ id: salesChannel.id }],
            options: [{ title: "Presentation", values: [item.variantTitle] }],
            variants: [
              {
                title: item.variantTitle,
                sku: item.sku,
                manage_inventory: true,
                allow_backorder: false,
                options: { Presentation: item.variantTitle },
                prices: [{ amount: item.priceInr, currency_code: "inr" }],
              },
            ],
          },
        ],
        additional_data: {
          plant_care_profile: item.plantCare,
        },
      },
    });

    const createdProduct = created[0];
    const variantId = createdProduct.variants?.[0]?.id;
    if (variantId) {
      const { data: variants } = await query.graph({
        entity: "product_variant",
        fields: ["id", "inventory_items.inventory_item_id"],
        filters: { id: variantId },
      });
      const inventoryItemId = (
        variants[0] as { inventory_items?: Array<{ inventory_item_id?: string | null }> } | undefined
      )?.inventory_items?.[0]?.inventory_item_id;

      if (inventoryItemId) {
        await createInventoryLevelsWorkflow(container).run({
          input: {
            inventory_levels: [
              {
                inventory_item_id: inventoryItemId,
                location_id: stockLocation.id,
                stocked_quantity: item.stockQuantity,
              },
            ],
          },
        });
      }
    }

    logger.info(
      `Seeded "${item.title}" (${item.sku}) at ₹${item.priceInr} INR, qty=${item.stockQuantity} in "${stockLocation.name}"`,
    );
  }

  logger.info(
    `SEED COMPLETE · Region=India (INR) · StockLocation=${stockLocation.name} · SalesChannel=${salesChannel.name} · PublishableKey=${publishableKey.token ?? publishableKey.id}`,
  );
}
