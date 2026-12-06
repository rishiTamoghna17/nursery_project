# Architecture · Nursery Storefront & Medusa 2 Commerce Backend

This repository separates the customer-facing editorial storefront (`apps/storefront`) from the commerce engine (`apps/backend`) while preserving strict server-side credential isolation and clean domain boundaries.

## 1. Monorepo Layout

| Path | Responsibility | Stack |
| --- | --- | --- |
| `apps/storefront/` | Editorial homepage, category listings (`/collections/[slug]`), botanical PDPs (`/products/[slug]`), care guides (`/learn/[slug]`), demo cart/checkout/wishlist/account previews, policy drafts | Next.js `16.x` (App Router, dynamic SSR), React `19.x`, TypeScript strict, `@medusajs/js-sdk` `2.23.2` |
| `apps/backend/` | Modular commerce API, Admin dashboard, PostgreSQL persistence, India (`INR`) pricing & inventory management, custom `plantCareModuleService` module | Medusa `2.23.2`, PostgreSQL `15.x`, Zod `4.6.x`, Vite Admin SDK |
| `.impeccable/review/` | Local browser audit & verification screenshots | Headless Google Chrome CDP captures |

## 2. Catalogue & Botanical Data Model

Rather than modifying Medusa core product tables or storing unstructured metadata bags on `Product`, structured horticulture and merchandising attributes live in an isolated custom Medusa module (`plantCareModuleService`) linked to Medusa `Product` via `defineLink`.

### Core Medusa Entities (`apps/backend/src/scripts/seed.ts`)
- **Store:** `Nursery Storefront` (default currency `inr`)
- **Region:** `India` (`inr`, country code `in`)
- **Sales Channel:** `Default Sales Channel`
- **Stock Location:** `Nursery Main Greenhouse` (`country_code: "in"`)
- **Product Categories (6):** `Palm Trees`, `Ornamental Plants`, `Indoor Plants`, `Outdoor Plants`, `Fruit Plants`, `Plant Add-ons`
- **Collections (2):** `The Indoor Edit` (`indoor-edit`), `A Balcony in Bloom` (`balcony-in-bloom`)
- **Products & Variants:** 12 seeded demo SKUs (`NUR-*`) linked to inventory items stocked at `Nursery Main Greenhouse` (`manage_inventory: true`)

### Custom `PlantCareModule` (`apps/backend/src/modules/plant-care/models/plant-care-profile.ts`)
Table: `plant_care_profile`  
Link table: `product_product_plantcaremodule_plant_care_profile` (`apps/backend/src/links/product-plant-profile.ts`)

| Column | Type | Purpose |
| --- | --- | --- |
| `id` | `text` (PK) | Module record ID |
| `botanical_name` | `text` (nullable) | Botanical nomenclature (for live plants; null for planters) |
| `short_description` | `text` (nullable) | Card summary copy |
| `plant_height`, `pot_size`, `plant_stage`, `propagation_method` | `text` (nullable) | Dispatch & presentation specs |
| `sunlight_level` | `enum` (`bright-indirect`, `full-sun`, `partial-sun`, `low-to-bright`, nullable) | Filterable light facet |
| `sunlight_label` | `text` (nullable) | Detailed storefront light guidance |
| `watering`, `soil`, `fertiliser`, `flowering_season`, `fruiting_season` | `text` (nullable) | Structured care profile fields |
| `difficulty` | `enum` (`beginner`, `moderate`, nullable) | Experience filter & badge |
| `environment` | `enum` (`indoor`, `outdoor`, `balcony`, `indoor-outdoor`, `universal`, nullable) | Space classification |
| `care_guide_slug` | `text` (nullable) | Links product to `/learn/[slug]` |
| `care_recommendations`, `plant_types`, `suitable_for` | `text[]` | Array facets and practical tips |
| `compare_at_price` | `number` (nullable) | Demo MRP display value (INR) |
| `featured`, `bestseller`, `is_demo` | `boolean` | Merchandising flags & explicit demo labelling |

### Database Migrations
- Core Medusa migrations: `npx medusa db:migrate`
- Custom module migrations: `Migration20261206192818.ts` under `apps/backend/src/modules/plant-care/migrations/`
- Link table synchronization: handled by `medusa db:migrate` reading `src/links/product-plant-profile.ts`

## 3. Storefront ↔ Backend Boundary

```
Browser (no secrets, no NEXT_PUBLIC_MEDUSA_*)
   │
   ▼ HTTPS / RSC / Next App Router (`force-dynamic`)
apps/storefront/lib/catalogue/repository.ts
   │  uses MEDUSA_BACKEND_URL + MEDUSA_PUBLISHABLE_KEY (server env only)
   ▼ `@medusajs/js-sdk` (abort timeout: MEDUSA_TIMEOUT_MS, default 5000ms)
apps/backend (Medusa 2 HTTP + Admin)
   │  query.graph({ entity: "product", fields: [..., "+plant_care_profile.*"] })
   ▼
PostgreSQL (`nursery_medusa`)
```

- **CORS isolation:** Configured explicitly via `STORE_CORS`, `ADMIN_CORS`, and `AUTH_CORS` (no wildcard `*`).
- **No silent fallback in production:** When Medusa is misconfigured (`MedusaConfigError`) or unreachable (`MedusaUnavailableError`), routes render `CatalogueUnavailableState` (`role="alert"`, `<h1>` on collection/product error screens) instead of silently serving static demo data. Dev-only fallback requires explicit `CATALOGUE_DEMO_FALLBACK=true` outside `NODE_ENV=production`.
- **Phase 2A Scope Boundary:** Payments (Razorpay), live shipping rates/tracking (Shipmozo / Blue Dart), live order placement, and WhatsApp messaging remain intentionally deferred to Phase 2B+.
