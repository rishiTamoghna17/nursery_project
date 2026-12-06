export interface CareGuideSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly checklist?: readonly string[];
}

export interface CareGuide {
  readonly slug: string;
  readonly title: string;
  readonly topic: string;
  readonly summary: string;
  readonly intro: string;
  readonly readingTime: string;
  readonly updatedAt: string;
  readonly photoKey: "hero" | "palms" | "ornamental" | "indoor" | "outdoor" | "fruit" | "addons" | "snake" | "pothos" | "fern";
  readonly sections: readonly CareGuideSection[];
  readonly relatedProductSlugs: readonly string[];
  readonly relatedGuideSlugs: readonly string[];
}

export const careGuides: readonly CareGuide[] = [
  {
    slug: "beginner-gardening",
    title: "Beginner Gardening",
    topic: "Getting Started",
    summary: "How to pick resilient plants for your light and build simple weekly care habits.",
    intro:
      "Starting with plants works best when you match the plant to the light you already have, choose pots with drainage holes, and check soil moisture with a finger rather than following a rigid calendar.",
    readingTime: "4 min read",
    updatedAt: "6 December 2026",
    photoKey: "pothos",
    sections: [
      {
        id: "observe-your-space",
        heading: "Start by observing your light",
        paragraphs: [
          "Before choosing a plant, watch where sunlight falls across your room or balcony in the morning and afternoon. Bright indirect light means a spot near a window where you can read comfortably without harsh midday glare hitting the leaves.",
          "Balconies facing south or west often receive several hours of direct sun, which suits flowering shrubs and citrus better than shade-adapted foliage plants.",
        ],
        checklist: [
          "East windows and bright rooms usually suit Golden Pothos, Areca Palm, and Monstera.",
          "Low-to-medium corners handle Snake Plant or Parlour Palm better than flowering plants.",
          "Sunny open balconies suit Hibiscus, Jasmine, Ixora, and Citrus.",
        ],
      },
      {
        id: "drainage-and-pots",
        heading: "Use containers that drain freely",
        paragraphs: [
          "Most beginner setbacks come from roots sitting in waterlogged potting mix. Always ensure the inner grow pot has unobstructed drainage holes so excess water can escape after watering.",
          "If you place a nursery pot inside a decorative ceramic cover pot without drainage holes, lift the plant out to water in a sink or balcony and empty any water left at the base.",
        ],
      },
      {
        id: "weekly-check",
        heading: "Build a gentle weekly check-in",
        paragraphs: [
          "Instead of watering every plant on the same day, touch the top 2 to 4 centimetres of potting mix once or twice a week. Water thoroughly only when that upper layer feels dry for your specific plant.",
        ],
      },
    ],
    relatedProductSlugs: ["snake-plant", "golden-pothos", "parlour-palm", "ceramic-planter"],
    relatedGuideSlugs: ["indoor-plant-care", "watering-guides", "soil-and-fertilizer"],
  },
  {
    slug: "indoor-plant-care",
    title: "Indoor Plant Care",
    topic: "Indoor Living",
    summary: "Balancing filtered room light, airflow, leaf cleaning, and slower indoor drying.",
    intro:
      "Plants grown indoors dry out more slowly than outdoor pots because there is less wind and direct heat. Giving leaves clean surfaces and consistent indirect brightness keeps growth steady.",
    readingTime: "4 min read",
    updatedAt: "6 December 2026",
    photoKey: "indoor",
    sections: [
      {
        id: "room-light",
        heading: "Place plants where light reaches the foliage",
        paragraphs: [
          "Light drops sharply even two or three metres away from a window. Rotate upright plants like Areca Palm or Snake Plant by a quarter turn every couple of weeks so stems do not lean sharply toward one side.",
        ],
      },
      {
        id: "airflow-and-vents",
        heading: "Mind air-conditioners and dust",
        paragraphs: [
          "Avoid placing ferns or tropical foliage directly underneath cold air-conditioning drafts or beside hot kitchen appliances, which dry leaf margins quickly.",
          "Wipe broad leaves gently with a soft damp cloth every few weeks so dust does not shade the leaf surface.",
        ],
        checklist: [
          "Keep foliage 1–2 feet clear of hot afternoon windowpanes where glass traps heat.",
          "Water less frequently in shaded rooms and cooler winter months.",
        ],
      },
    ],
    relatedProductSlugs: ["areca-palm", "monstera-deliciosa", "snake-plant", "boston-fern"],
    relatedGuideSlugs: ["watering-guides", "beginner-gardening", "common-plant-problems"],
  },
  {
    slug: "balcony-gardening",
    title: "Balcony Gardening",
    topic: "Balconies & Patios",
    summary: "Planning for sun hours, wind exposure, pot materials, and clean water runoff.",
    intro:
      "Balconies experience stronger sun, wind, and temperature swings than indoor rooms. Choosing breathable pots and grouping sun-loving plants along the brightest edge helps them settle cleanly.",
    readingTime: "4 min read",
    updatedAt: "6 December 2026",
    photoKey: "outdoor",
    sections: [
      {
        id: "sun-and-wind",
        heading: "Map sun hours and wind corridors",
        paragraphs: [
          "Track how many hours of unobstructed sun hit your railing versus the shaded inner wall. High-floor balconies often get brisk dry winds that dry out small pots faster.",
        ],
      },
      {
        id: "containers-and-saucers",
        heading: "Choose stable, breathable pots",
        paragraphs: [
          "Unglazed terracotta pots allow air to move through pot walls and add weight so tall plants do not tip easily in gusty weather. Use saucers where needed to keep balcony floors tidy, while emptying standing runoff after rain or heavy watering.",
        ],
      },
    ],
    relatedProductSlugs: ["jasmine", "hibiscus", "ixora-dwarf", "terracotta-planter-trio"],
    relatedGuideSlugs: ["flowering-plant-care", "fruit-plant-care", "watering-guides"],
  },
  {
    slug: "flowering-plant-care",
    title: "Flowering Plant Care",
    topic: "Blooms & Colour",
    summary: "Sunlight minimums, deadheading spent blooms, and supporting bud formation.",
    intro:
      "Flowering plants invest significant energy into making buds. Most blooms fade indoors simply because they need more hours of direct outdoor sunlight than a living room provides.",
    readingTime: "4 min read",
    updatedAt: "6 December 2026",
    photoKey: "ornamental",
    sections: [
      {
        id: "sunlight-for-buds",
        heading: "Prioritize direct sun for steady buds",
        paragraphs: [
          "Tropical bloomers like Hibiscus, Jasmine, and Ixora generally need 4 to 6 hours of direct sunlight daily to set buds reliably. In deep shade they may hold green leaves without flowering.",
        ],
      },
      {
        id: "pruning-and-feeding",
        heading: "Deadhead and prune lightly after flushes",
        paragraphs: [
          "Removing spent flowers and lightly tipping leggy stems after a bloom cycle encourages branching and fresh flower buds. Feed gently with organic compost or balanced bloom nutrition during active warm growth rather than forcing stressed plants.",
        ],
      },
    ],
    relatedProductSlugs: ["hibiscus", "jasmine", "ixora-dwarf"],
    relatedGuideSlugs: ["balcony-gardening", "soil-and-fertilizer", "common-plant-problems"],
  },
  {
    slug: "fruit-plant-care",
    title: "Fruit Plant Care",
    topic: "Terrace Orchards",
    summary: "Container depth, full sun placement, graft care, and steady moisture for fruiting pots.",
    intro:
      "Growing compact fruit trees like patio citrus in containers is rewarding when they receive bright open sun, generous root space, and steady watering while blossoms and young fruit develop.",
    readingTime: "4 min read",
    updatedAt: "6 December 2026",
    photoKey: "fruit",
    sections: [
      {
        id: "root-space-and-sun",
        heading: "Give fruiting roots room and full sun",
        paragraphs: [
          "Dwarf citrus and container fruit saplings perform best with 6 or more hours of direct sunlight and a sturdy 12-to-16 inch container as they mature. Avoid sudden swings between bone-dry soil and heavy flooding while young fruit is setting.",
        ],
      },
      {
        id: "graft-and-pollination",
        heading: "Check below the graft union",
        paragraphs: [
          "Many nursery fruit saplings are grafted onto hardy rootstock. If vigorous shoots sprout from the lower trunk below the swollen graft scar, pinch or trim them away so energy stays with the fruiting upper canopy.",
        ],
      },
    ],
    relatedProductSlugs: ["citrus-plant", "terracotta-planter-trio"],
    relatedGuideSlugs: ["balcony-gardening", "soil-and-fertilizer", "watering-guides"],
  },
  {
    slug: "soil-and-fertilizer",
    title: "Soil and Fertilizer",
    topic: "Potting Mixes",
    summary: "Why structure and aeration matter more than heavy feeding, and how to feed gently.",
    intro:
      "Good potting mix holds enough moisture for roots to drink while leaving tiny air pockets so roots can breathe. Over-compacted garden clay indoors suffocates roots far more quickly than low fertilizer.",
    readingTime: "5 min read",
    updatedAt: "6 December 2026",
    photoKey: "addons",
    sections: [
      {
        id: "aeration-and-drainage",
        heading: "Build airy structure for potted roots",
        paragraphs: [
          "Unlike open ground, container soil has limited depth and no earthworms loosening it daily. Blending compost or coco-peat with coarse sand, perlite, or bark chips keeps mixes from compacting into dense mud.",
          "Snake plants and succulents prefer grittier, faster-draining mixes, while moisture-loving ferns appreciate slightly higher organic humus.",
        ],
      },
      {
        id: "gentle-feeding",
        heading: "Feed actively growing plants, never wilted ones",
        paragraphs: [
          "Fertilizer supports active growth during spring and monsoon months, not recovery from drought or root rot. Always water plain mix first if dry, and dilute liquid feeds carefully so salts do not burn delicate feeder roots.",
        ],
      },
    ],
    relatedProductSlugs: ["terracotta-planter-trio", "ceramic-planter", "monstera-deliciosa"],
    relatedGuideSlugs: ["beginner-gardening", "watering-guides", "common-plant-problems"],
  },
  {
    slug: "watering-guides",
    title: "Watering Guides",
    topic: "Watering Basics",
    summary: "Testing soil depth, adjusting across Indian seasons, and watering deeply without soaking.",
    intro:
      "Most potted plants prefer a thorough soak followed by a drying period tailored to their species, rather than tiny daily splashes that only wet the surface.",
    readingTime: "4 min read",
    updatedAt: "6 December 2026",
    photoKey: "fern",
    sections: [
      {
        id: "finger-test",
        heading: "Check beneath the top crust",
        paragraphs: [
          "Surface soil often dries under a ceiling fan while the lower root ball stays wet. Push a finger 2–4 cm into the potting mix (or lift small pots to feel their weight) before adding more water.",
        ],
      },
      {
        id: "seasonal-shifts",
        heading: "Adjust through summer, monsoon, and winter",
        paragraphs: [
          "Outdoor balcony plants may need frequent morning watering in peak April–May heat, whereas high monsoon humidity and cool winter weeks slow evaporation drastically.",
        ],
        checklist: [
          "Water early in the morning when possible so foliage dries quickly.",
          "Ensure saucers are emptied 15 minutes after watering.",
          "Never leave indoor cover pots holding standing water at the bottom.",
        ],
      },
    ],
    relatedProductSlugs: ["boston-fern", "snake-plant", "golden-pothos", "ceramic-planter"],
    relatedGuideSlugs: ["soil-and-fertilizer", "indoor-plant-care", "common-plant-problems"],
  },
  {
    slug: "common-plant-problems",
    title: "Common Plant Problems",
    topic: "Troubleshooting",
    summary: "Diagnosing yellow leaves, brown leaf tips, drooping stems, and routine balcony pests.",
    intro:
      "Leaves change colour to signal stress—usually from light, water, or pot drainage. Checking the soil and undersides of leaves first helps you fix the cause calmly.",
    readingTime: "5 min read",
    updatedAt: "6 December 2026",
    photoKey: "palms",
    sections: [
      {
        id: "yellow-vs-crispy",
        heading: "Yellow soft leaves vs. dry crispy edges",
        paragraphs: [
          "Soft, yellowing lower leaves paired with soggy soil usually point to over-watering or blocked pot drainage. Dry, papery brown tips often trace back to underwatering, dry hot air, or sudden harsh afternoon sun.",
        ],
      },
      {
        id: "routine-pest-checks",
        heading: "Check new shoots and leaf undersides",
        paragraphs: [
          "Outdoor hibiscus, jasmine, and citrus occasionally attract aphids, mealybugs, or spider mites on tender shoots. Catching small clusters early lets you rinse leaves with a steady stream of water or wipe them clean before they spread.",
        ],
      },
    ],
    relatedProductSlugs: ["hibiscus", "areca-palm", "boston-fern"],
    relatedGuideSlugs: ["watering-guides", "indoor-plant-care", "flowering-plant-care"],
  },
];

export function getGuideBySlug(slug: string): CareGuide | undefined {
  return careGuides.find((guide) => guide.slug === slug);
}
