# Storefront photography replacement list

The 10 WebP files in `public/botanical/` are generated visual placeholders. Every image renders a `Placeholder image` caption in view, and the matching `.webp.json` sidecars record how they were produced. Replace the records in `lib/catalogue/seed.ts` (switching `placeholder(...)` to `approved(...)`) and the corresponding asset files when real nursery photographs arrive—no component structure changes are required.

See the complete 10-asset inventory and 22-placement checklist in [docs/photography-replacement-checklist.md](../../docs/photography-replacement-checklist.md).

| Placement | Placeholder file | Replacement needed |
| --- | --- | --- |
| Homepage hero | `greenhouse.webp` | Wide, sunlit nursery scene with plants and pots. Leave enough room around the subject for tablet and mobile crops. |
| Category tiles | `palms.webp`, `ornamental.webp`, `indoor.webp`, `outdoor.webp`, `fruit.webp`, `add-ons.webp` | One approved, clearly recognizable portrait image per category. Confirm categories against the actual catalogue. |
| Best Sellers | `palms.webp`, `snake.webp`, `pothos.webp`, `ornamental.webp` | Separate 4:5 SKU photographs of each actual bestseller, showing full plant, supplied pot and approximate dispatch size. Confirm rankings and use current stock data. |
| Featured collections | `indoor.webp`, `outdoor.webp` | Distinct landscape editorial photographs for the actual indoor and balcony collections. |
| Nursery story | `fern.webp` | An approved photograph of the business’s actual growing space, plants or nursery work. |

For each replacement record the rights or owner approval, subject, credit if required, alt text, and crop. Keep category/editorial and SKU photography separate when the real catalogue is available. Remove the placeholder marker only from verified assets.
