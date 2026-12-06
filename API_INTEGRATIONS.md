# API Integrations · Nursery Platform

This document describes the active Phase 2A commerce API boundary and the deferred Phase 2B+ integrations.

## 1. Medusa 2 Store API (Active in Phase 2A)

- **SDK:** `@medusajs/js-sdk` (`2.23.2`), initialized strictly on the server in `apps/storefront/lib/catalogue/medusa-client.ts`.
- **Server-only Environment Variables (`apps/storefront/.env.local`):**
  - `MEDUSA_BACKEND_URL` (e.g. `http://127.0.0.1:9000`)
  - `MEDUSA_PUBLISHABLE_KEY` (passed as `x-publishable-api-key` by the server SDK; never prefixed with `NEXT_PUBLIC_`)
  - `MEDUSA_TIMEOUT_MS` (default `5000`, enforced via `AbortSignal.timeout`)
  - `CATALOGUE_DEMO_FALLBACK` (default `false`; only honoured outside production)

### Endpoints Consumed by Storefront
| Method & Path | Purpose | Key Query / Response Behavior |
| --- | --- | --- |
| `GET /store/regions` | Resolve active India (`in` / `inr`) region ID | Cached briefly in-memory on the server for region pricing calculation (`region_id`) |
| `GET /store/product-categories` | Fetch storefront categories (`limit=50`) | Maps category handles, titles, descriptions, and metadata |
| `GET /store/collections` | Fetch curated collections (`indoor-edit`, `balcony-in-bloom`) | Maps collection slugs and titles |
| `GET /store/products` | List & filter products (`fields=*variants.calculated_price,+variants.inventory_quantity,+variants.manage_inventory,+variants.allow_backorder,+categories.*,+plant_care_profile.*`) | Returns India INR pricing, live greenhouse stock counts, and linked `PlantCareProfile` fields |

### Middleware & Query Field Exposure (`apps/backend/src/api/middlewares.ts`)
- `allowFields("plant_care_profile", "plant_care_profile.*")` is registered on `/store/products` and `/store/products/:id` **without `method`** so Medusa's `RoutesSorter` places it in the `global` bucket ahead of `@medusajs/medusa`'s `validateAndTransformQuery`.
- `/admin/products` and `/admin/products/:id` intentionally omit `allowFields` (since Admin `queryConfig.allowed` is unset, restricting it would strip core `id`/`variants` fields); instead they register `additionalDataValidator` for `plant_care_profile` using `PlantCareProfileInputSchema`.

## 2. Medusa 2 Custom & Admin APIs (Active in Phase 2A)

| Endpoint | Auth | Purpose |
| --- | --- | --- |
| `GET /health` | Public | Verifies Medusa HTTP process readiness, PostgreSQL query execution (`database: "connected"`), and initialized Store record |
| `GET /admin/products/:id/plant-profile` | Admin bearer/session | Returns the linked `PlantCareProfile` record for a product |
| `PUT /admin/products/:id/plant-profile` | Admin bearer/session | Validates payload with Zod and executes `upsertPlantCareProfileWorkflow` to create/update and link `PlantCareProfile` |
| `POST /admin/products` / `POST /admin/products/:id` (`additional_data.plant_care_profile`) | Admin bearer/session | Persists/updates linked `PlantCareProfile` via `createProductsWorkflow.hooks.productsCreated` and `updateProductsWorkflow.hooks.productsUpdated` |
| **Medusa Admin UI Widget** (`src/admin/widgets/product-plant-profile.tsx`) | Admin session | Renders `Nursery Plant & Care Profile` inside `/app/products/:id` for visual inspection and editing |

## 3. Newsletter Route (`apps/storefront/app/api/newsletter/route.ts`)

- Validates email syntax cleanly on the server.
- Returns `503` when `NEWSLETTER_WEBHOOK_URL` is unset so no fake subscription success is claimed.

## 4. Failure Modes & Timeouts

- **Request timeout:** `MEDUSA_TIMEOUT_MS` (default `5000` ms) aborts stalled requests and throws `MedusaUnavailableError`.
- **Missing configuration:** Missing `MEDUSA_BACKEND_URL` or `MEDUSA_PUBLISHABLE_KEY` throws `MedusaConfigError` immediately rather than falling back silently.
- **Unreachable backend / `5xx`:** Mapped to `MedusaUnavailableError`, surfaced in storefront UI via `CatalogueUnavailableState`.
- **Invalid product/collection slug (`404` / empty):** `getProductBySlug` / `getCollectionBySlug` returns `null`, triggering Next.js `notFound()`.

## 5. Deferred Integrations (Phase 2B+)

The following integrations are **not** connected yet and must remain stubbed/previewed until Phase 2B+:
- **Razorpay** payments & signed webhooks
- **Shipmozo / Blue Dart** courier serviceability, rate calculation & shipment tracking
- **WhatsApp Business** notifications & support
- **Medusa Cart / Order / Customer Auth checkout submission**
