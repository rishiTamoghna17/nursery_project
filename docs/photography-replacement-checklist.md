# Storefront Photography Replacement Checklist

All storefront photographs currently come from centrally configured placeholder records in `apps/storefront/lib/catalogue/seed.ts` (`photos` object) backed by 10 generated WebP files in `apps/storefront/public/botanical/` (each accompanied by a `.webp.json` generation prompt sidecar). `apps/storefront/components/photo.tsx` renders an explicit `Placeholder image` label whenever `photo.kind === "placeholder"` so generated assets are never presented as actual nursery inventory.

## Replacement Workflow (No Component Changes Required)

1. Capture or license an approved photograph matching the placement aspect ratio and framing notes below.
2. Save the optimized asset in `apps/storefront/public/botanical/` (or configure an approved CDN host in `apps/storefront/next.config.ts`).
3. Update the matching entry inside `photos` (or add a dedicated SKU photo key) in `apps/storefront/lib/catalogue/seed.ts` using `approved(src, alt, position?, label?)` instead of `placeholder(...)`.
4. Leave `components/photo.tsx`, `components/catalogue-preview.tsx`, `components/product-gallery.tsx`, `app/page.tsx`, `app/collections/[slug]/page.tsx`, and `app/products/[slug]/page.tsx` untouched — switching `kind` to `"approved"` automatically hides the `Placeholder image` label while preserving aspect ratios, `sizes`, and `object-fit` rules.
5. Record provenance (photographer/source, date, owner approval, rights, and subject) before removing any placeholder marker.

## Complete Placeholder Asset Inventory (`apps/storefront/public/botanical/`)

| File | Sidecar | Current shared placements |
| --- | --- | --- |
| `greenhouse.webp` | `greenhouse.webp.json` | Homepage hero, `All Demo Plants` hero, secondary PDP context views (`Areca Palm`, `Boston Fern`, `Monstera Deliciosa`) |
| `palms.webp` | `palms.webp.json` | Category `Palm Trees`, SKUs `Areca Palm` & `Parlour Palm`, secondary context (`Ceramic Planter`) |
| `ornamental.webp` | `ornamental.webp.json` | Category `Ornamental Plants`, collection `Flowering & Ornamental Plants`, SKUs `Hibiscus` & `Ixora Dwarf`, secondary context (`Jasmine`) |
| `indoor.webp` | `indoor.webp.json` | Category `Indoor Plants`, collection `The Indoor Edit`, SKU `Monstera Deliciosa`, secondary context (`Snake Plant`, `Parlour Palm`) |
| `outdoor.webp` | `outdoor.webp.json` | Category `Outdoor Plants`, collection `A Balcony in Bloom`, SKU `Jasmine`, secondary context (`Hibiscus`, `Citrus Plant`, `Ixora Dwarf`) |
| `fruit.webp` | `fruit.webp.json` | Category `Fruit Plants`, SKU `Citrus Plant` |
| `add-ons.webp` | `add-ons.webp.json` | Category `Plant Add-ons`, SKUs `Ceramic Planter` & `Terracotta Planter Trio`, secondary context (`Areca Palm`, `Golden Pothos`) |
| `snake.webp` | `snake.webp.json` | SKU `Snake Plant`, secondary context (`Terracotta Planter Trio`) |
| `pothos.webp` | `pothos.webp.json` | SKU `Golden Pothos` |
| `fern.webp` | `fern.webp.json` | Nursery Story section, SKU `Boston Fern` |

## Placement Replacement Checklist

| Status | Placement | Config location (`seed.ts`) | Current placeholder | Required aspect & framing | Replacement criteria |
| --- | --- | --- | --- | --- | --- |
| [ ] | Homepage split hero | `photos.hero` | `greenhouse.webp` | Landscape `1.4` desktop / `1.16` mobile; subject near `55%` vertical | Wide sunlit shot of the actual nursery or shade house entrance with plants and pots. |
| [ ] | Nursery Story editorial | `photos.fern` | `fern.webp` | Landscape `1.22` | Authentic photograph of the nursery's actual growing benches or potting table. |
| [ ] | Category: Palm Trees | `photos.palms` | `palms.webp` | Portrait `4:5` (card) / `1.45` (hero) | Approved photo of healthy palm specimens grown by the nursery. |
| [ ] | Category: Ornamental Plants | `photos.ornamental` | `ornamental.webp` | Portrait `4:5` (card) / `1.45` (hero) | Approved photo of flowering/ornamental plants from the live catalogue. |
| [ ] | Category: Indoor Plants | `photos.indoor` | `indoor.webp` | Portrait `4:5` (card) / `1.45` (hero) | Approved photo of indoor foliage plants in natural light. |
| [ ] | Category: Outdoor Plants | `photos.outdoor` | `outdoor.webp` | Portrait `4:5` (card) / `1.45` (hero) | Approved photo of balcony/patio plants in natural outdoor light. |
| [ ] | Category: Fruit Plants | `photos.fruit` | `fruit.webp` | Portrait `4:5` (card) / `1.45` (hero) | Approved photo of fruiting/citrus plants offered in the catalogue. |
| [ ] | Category: Plant Add-ons | `photos.addons` | `add-ons.webp` | Portrait `4:5` (card) / `1.45` (hero) | Approved photo of actual pots, planters, or soil/care add-ons sold. |
| [ ] | Collection: The Indoor Edit | `curatedCollections[0].photo` | `indoor.webp` | Landscape `3:2` (`1.5`) | Distinct editorial shot styling indoor plants in a bright room. |
| [ ] | Collection: A Balcony in Bloom | `curatedCollections[1].photo` | `outdoor.webp` | Landscape `3:2` (`1.5`) | Distinct editorial shot styling flowering balcony plants and pots. |
| [ ] | SKU: Areca Palm | `seedProducts` (`areca-palm`) | `palms.webp` + 2 gallery views | Portrait `4:5` | Dedicated SKU shots showing full plant, supplied nursery pot, and dispatch height (60–75 cm). |
| [ ] | SKU: Snake Plant | `seedProducts` (`snake-plant`) | `snake.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing full plant, supplied pot, and realistic dispatch height. |
| [ ] | SKU: Golden Pothos | `seedProducts` (`golden-pothos`) | `pothos.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing trailing vines, supplied pot, and realistic fullness. |
| [ ] | SKU: Hibiscus | `seedProducts` (`hibiscus`) | `ornamental.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing shrub habit, bloom colour, and supplied grow bag/pot. |
| [ ] | SKU: Jasmine | `seedProducts` (`jasmine`) | `outdoor.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing trained climber stems, blooms, and supplied pot. |
| [ ] | SKU: Citrus Plant | `seedProducts` (`citrus-plant`) | `fruit.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing grafted sapling, foliage, and pot scale. |
| [ ] | SKU: Ceramic Planter | `seedProducts` (`ceramic-planter`) | `add-ons.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing exact stoneware glaze, scale, and base finish. |
| [ ] | SKU: Boston Fern | `seedProducts` (`boston-fern`) | `fern.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing frond spread and hanging/tabletop pot. |
| [ ] | SKU: Monstera Deliciosa | `seedProducts` (`monstera-deliciosa`) | `indoor.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing actual leaf fenestration count and pot size. |
| [ ] | SKU: Parlour Palm | `seedProducts` (`parlour-palm`) | `palms.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots distinct from Areca Palm showing compact tabletop scale. |
| [ ] | SKU: Ixora Dwarf | `seedProducts` (`ixora-dwarf`) | `ornamental.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots distinct from Hibiscus showing Ixora flower clusters. |
| [ ] | SKU: Terracotta Planter Trio | `seedProducts` (`terracotta-planter-trio`) | `add-ons.webp` + 1 gallery view | Portrait `4:5` | Dedicated SKU shots showing all three clay pot sizes (12, 15, 18 cm) and drainage holes. |

## Provenance & Separation Rules

- **Separate editorial and SKU photography:** Currently several categories, collections, and SKUs share placeholder files (`palms.webp`, `ornamental.webp`, `indoor.webp`, `outdoor.webp`, `add-ons.webp`). Replace each SKU with its own dedicated nursery photograph showing realistic dispatch size and pot.
- **No unverified claims:** Never switch an entry to `approved(...)` unless the photograph depicts the real SKU/growing space and has commercial usage rights.
