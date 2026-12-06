# Progress

## 6 December 2026

- Captured confirmed product facts and the preferred stack in [PRODUCT.md](PRODUCT.md).
- Recorded the botanical editorial direction in [DESIGN.md](DESIGN.md).
- Saved the confirmed comp-first workflow for landing pages and showcases in [.impeccable/config.json](.impeccable/config.json).
- Proposed launch scope, system boundaries, and hosting options in [PLAN.md](PLAN.md). Initialized the review log in [REVIEW.md](REVIEW.md).

## Prior stage · Foundation ready for implementation

- **Last updated:** 6 December 2026.
- **Completed:** Inspected the workspace, verified the three requested skill files, used the Codex skill installer to discover optional skills, documented the stack gap, and incorporated the updated homepage, catalogue, learning, and shipping requirements.
- **Decisions:** Use the written Praakruthi brief as the primary visual reference. Carry the care-led approach into the newly specified split hero and learning section. Use labeled preview content. Maintain DESIGN.md as the authoritative token spec.
- **Files:** Created AGENTS.md. Updated PRODUCT.md, PLAN.md, PROGRESS.md, REVIEW.md, DESIGN.md, and the design-system master.
- **Checks run:** `rg --files --hidden`, `ls -la`, `git status --short --branch` (no repository), curated `list-skills.py --format json`, UI/UX Pro Max gallery-focus search, and computed token contrast checks. Documentation verification is recorded in REVIEW.md.
- **Blockers:** No Git metadata, package manifest, frontend, backend, or database configuration. Reference screenshots and approved images were absent from the current assignment attachment and workspace.
- **Pending:** A split-hero comp, local storefront scaffold, homepage, representative catalogue inputs, inventory ownership, and fulfillment decisions. The earlier care-led comps remain exploratory.
- **Next task:** With scaffold authorization, establish `apps/storefront` and validate the agreed homepage as a local, demo-data-only route.

## Milestone 2 · Storefront foundation and homepage

- **Last updated:** 6 December 2026.
- **Built:** Initialized local Git on `main` after checking the workspace and its parents. Added the npm-managed Next.js App Router app, strict TypeScript, Tailwind, ESLint, and optimized Newsreader and DM Sans.
- **Route:** `/` renders the editorial homepage. Its editable sample content lives in `apps/storefront/lib/home-content.ts`. Search, menu, and wishlist operate within the preview. Account, bag, and newsletter communicate their preview limits.
- **Checks:** `npm run dev`, loopback GET `/`, `npm run build`, `npm run typecheck`, and `npm run lint` passed. Playwright verified local browser interactions and layout at 1440px, 768px, 390px, and 360px. Axe reported zero violations for the enabled checks at the three required widths. No component test suite is configured. See REVIEW.md for snapshots and critique evidence.
- **Review fixes:** Improved category destinations and dialog focus, opened space around the mobile wordmark, moved fictional-review disclosure above the quote, corrected form placeholder contrast, and clarified search and wishlist states.
- **Assets:** `docs/reference/` was absent. Added ten labeled editorial placeholders with generation provenance and a [photography replacement list](apps/storefront/PHOTOGRAPHY.md).
- **Pending:** Verified catalogue, nursery photography, verified reviews, and owner-approved brand, contact, and policy details. Category and product routes and live integrations belong to later milestones.

## Milestone 2.1 · Homepage quality refinement and functional verification

- **Last updated:** 6 December 2026.
- **Completed:**
  - Upgraded Best Sellers product cards with selling price, MRP/discount %, text availability (`Demo · In stock` / `Demo · Sold out`), short plant descriptions, Quick Add to Cart, and product detail navigation (`/?plant=...#plant-details`).
  - Made all 6 category cards and both Featured Collections (`The Indoor Edit`, `A Balcony in Bloom`) clickable `<Link>` cards opening filtered demo listings (`/?browse=...#catalogue`) with category/collection filter pills.
  - Verified and completed navigation: `Wordmark` returns to `/`, category links open filtered listings, Search filters products/categories/collections/guides with submit/clear/no-results recovery, Account clearly explains preview status with useful destinations, Wishlist works across dialog and product detail preview (`sessionStorage`-backed for the session), Shopping Bag renders live `CartContents` with quantity controls/clear/subtotal, and mobile menu works cleanly.
  - Updated Newsletter with client + server email validation, value preservation on error, loading state (`Subscribing…`), and `POST /api/newsletter` returning `503` unless `NEWSLETTER_WEBHOOK_URL` is configured.
  - Created [docs/photography-replacement-checklist.md](docs/photography-replacement-checklist.md), linked [apps/storefront/PHOTOGRAPHY.md](apps/storefront/PHOTOGRAPHY.md), and added `approved()` in `apps/storefront/lib/home-content.ts` so real photos swap cleanly without component edits.
  - Refined responsive tablet/desktop grids and visual separation (`#plant-details` spotlight surface, disabled `Sold Out` contrast, inline card arrows).
- **Checks run:** `npm --prefix apps/storefront run typecheck` (passed), `npm --prefix apps/storefront run lint` (passed), `npm --prefix apps/storefront run build` (passed), and headless Google Chrome CDP verification across `1440px`, `1024px`, `768px`, `390px`, and `360px` viewports plus interactive flows (passed with 0 console errors, 0 failed responses, and 0 horizontal overflow). Visual captures inspected in `.impeccable/review/milestone-2.1/`.
- **Not run / unavailable:** No component test suite (`vitest`/`jest`) or `playwright` npm package is installed in `apps/storefront`; `impeccable` CLI engine (`0.1.36`) could not download offline.
- **Remaining / next:** Supply approved nursery photography and verified catalogue/contact/policy data before moving to Phase 1 dedicated routes (`/collections/[slug]`, `/products/[slug]`, `/learn`, checkout/policies) and later Medusa/Razorpay/Shipmozo/WhatsApp integrations.

## Milestone 3 · Category listing and product detail experiences

- **Last updated:** 6 December 2026.
- **Completed:**
  - Created strongly typed catalogue domain model (`apps/storefront/lib/catalogue/types.ts`), 12-item demo product & 6-category seed data (`apps/storefront/lib/catalogue/seed.ts`), and `CatalogueRepository` service abstraction (`apps/storefront/lib/catalogue/repository.ts`) ready for later Medusa Store API swap without UI rewrites.
  - Built `/collections/[slug]` (`apps/storefront/app/collections/[slug]/page.tsx`, `apps/storefront/components/collection-browser.tsx`) covering all 6 business categories (`palm-trees`, `ornamental-plants`, `indoor-plants`, `outdoor-plants`, `fruit-plants`, `plant-add-ons`), `flowering-plants` alias, `indoor-edit`, `balcony-in-bloom`, and `all` with breadcrumbs, editorial hero, live product count, URL-driven search/price/plant-type/sunlight/in-stock filters, sort controls, mobile `<dialog>` filter drawer, empty state reset, Load More pagination, and related categories.
  - Built `/products/[slug]` (`apps/storefront/app/products/[slug]/page.tsx`, `apps/storefront/components/product-gallery.tsx`, `apps/storefront/components/product-purchase.tsx`) with breadcrumbs, keyboard-operable gallery + enlarge modal, title & italic botanical name, demo price/MRP/discount, stock availability, size & pot specs, quantity stepper, Add to Demo Bag, Wishlist toggle, 6-digit PIN-code preview checker, delivery preview notice, care profile (sunlight, watering, soil & fertiliser, flowering/fruiting where applicable, practical tips), honest unverified-review notice, and related products.
  - Updated homepage links, desktop/mobile nav, Search, Wishlist, and Bag to use `/collections/[slug]` and `/products/[slug]`, and added server-side compatibility redirects on `/` for legacy `/?browse=...` and `/?plant=...` URLs.
  - Added canonical URLs, `metadataBase`, descriptive page titles/descriptions, and `BreadcrumbList` JSON-LD (gating commercial `Product`/`Offer` schema until verified non-demo inventory is connected).
- **Checks run:** `npm --prefix apps/storefront run typecheck` (passed), `npm --prefix apps/storefront run lint` (passed, 0 errors/0 warnings), `npm --prefix apps/storefront test` (5/5 `node --test` repository assertions passed), `npm --prefix apps/storefront run build` (passed, 27/27 routes built), and headless Google Chrome CDP verification across `/collections/indoor-plants`, `/collections/flowering-plants`, `/products/areca-palm`, `/products/hibiscus`, and `/` at `1440px`, `768px`, and `390px` (0 console errors, 0 failed responses, 0 broken images, 0 horizontal overflow, 0 interactive targets `< 44px`).
- **Remaining / next:** Build `/learn` and `/learn/[slug]` plant care articles (and prototype `/cart`, `/checkout`, `/account`, and policy pages) or supply verified nursery catalogue/photography before connecting Medusa, Shipmozo, Razorpay, and WhatsApp.

## Milestone 3.1 · Complete storefront quality audit

- **Last updated:** 6 December 2026.
- **Completed:**
  - Audited all 23 live routes (`/`, 10 `/collections/[slug]` routes, 12 `/products/[slug]` routes) and 3 error routes (`/collections/nonexistent`, `/products/nonexistent`, `/random-missing-route`).
  - Removed the fictional customer quotation from `/` (`app/page.tsx`, `app/globals.css`) so zero unverified quotes appear anywhere in the storefront.
  - Added branded editorial 404 page (`apps/storefront/app/not-found.tsx`) with header/footer navigation and recovery actions.
  - Replaced `decorative` (`alt=""`) on category, collection, and product card photos with meaningful visual alt descriptions in `seed.ts`, and added unit assertions verifying alt text, botanical names, and discount inputs.
  - Updated [docs/photography-replacement-checklist.md](docs/photography-replacement-checklist.md) and [apps/storefront/PHOTOGRAPHY.md](apps/storefront/PHOTOGRAPHY.md) with the complete 10-asset placeholder inventory and 22-placement checklist.
  - Fixed `/favicon.ico` 404 via redirect in `next.config.ts`, refined PDP stepper quantity when demo stock limit is reached, and raised mobile filter drawer/chip targets to `44px`.
- **Checks run:** `typecheck`, `lint`, `npm test` (`6/6` passing), `npm run build` (`27/27` routes), and headless Chrome CDP audit across all 23 live routes, 3 `404` routes, 5 widths (`1440px`, `1024px`, `768px`, `390px`, `360px`), and all interactive flows (`0` console errors, `0` unexpected HTTP failures).
- **Remaining / next:** Build `/learn` and `/learn/[slug]` plant care articles plus prototype `/cart`, `/checkout`, `/account`, and policy pages (or ingest real nursery photography and SKU data) before starting Medusa, Shipmozo, and Razorpay integrations.

## Milestone 4 · Complete customer shopping experience

- **Last updated:** 6 December 2026.
- **Completed:**
  - Upgraded `PreviewCart` (`localStorage`-backed persistence synced between bag drawer and pages, MRP/discount/subtotal calculation, and `removeItem`), updated `SiteHeader` (added `Care Guides` link), `SiteFooter` (4-column grouped Shop, Learn, and Nursery & Policies links), and `StorefrontTools` (Search indexes `/learn/[slug]` guides; menu/wishlist/account link to dedicated pages).
  - Built `/cart` (`apps/storefront/app/cart/page.tsx`, `components/cart-page-client.tsx`) with thumbnails, unit/line pricing, quantity steppers, item removal, demo MRP discount savings, shipping placeholder (`Pending Shipmozo rates`), empty state, Continue Shopping, and Proceed to Checkout Prototype.
  - Built `/checkout` (`apps/storefront/app/checkout/page.tsx`, `components/checkout-client.tsx`) with customer info, Indian delivery address fields, Razorpay payment method UI preview (collecting zero sensitive payment credentials), focusable Error Summary + inline `onBlur`/submit validation (including 10-digit mobile and 6-digit Indian PIN code), order summary, and honest prototype validation confirmation that places no real order.
  - Built `/wishlist` (`apps/storefront/app/wishlist/page.tsx`) and `/account` (`apps/storefront/app/account/page.tsx`) with synced local wishlist actions/empty state and preview layouts for Sign In/Register, Profile, Address Book, and Orders.
  - Built `/learn` and `/learn/[slug]` (`apps/storefront/lib/learn/guides.ts`, `app/learn/page.tsx`, `app/learn/[slug]/page.tsx`) for all 8 care topics (Beginner Gardening, Indoor Plant Care, Balcony Gardening, Flowering Plant Care, Fruit Plant Care, Soil and Fertilizer, Watering Guides, Common Plant Problems) with editorial hero, TOC, 65ch article prose, related demo products, related guides, updated dates, and SEO metadata.
  - Built `/about`, `/contact`, `/shipping`, `/returns`, `/privacy`, and `/terms` using a shared draft/preview layout (`components/policy-page.tsx`) with zero invented contact, tax, shipping, or legal promises, and created `OWNER_INPUTS.md` documenting all owner confirmations required before launch.
- **Checks run:** `npm --prefix apps/storefront run typecheck` (passed), `npm --prefix apps/storefront run lint` (passed), `npm --prefix apps/storefront test` (`7/7` passing), `npm --prefix apps/storefront run build` (`46/46` routes), and headless Chrome verification across all 19 new routes + `/`, `/collections/indoor-plants`, `/products/areca-palm`, `/learn/missing-guide` (`404`), and `1440px`/`1024px`/`768px`/`390px`/`360px` viewports (`0` console errors, `0` unexpected HTTP failures, `0` horizontal overflow, `0` interactive targets `< 44px`).
- **Remaining / next:** Ingest owner inputs (`OWNER_INPUTS.md`) and real nursery photography (`docs/photography-replacement-checklist.md`), then begin Phase 2 backend integration with Medusa 2 + PostgreSQL catalogue/cart/orders, Shipmozo pincode/shipping, Razorpay test-mode payments, and WhatsApp Business support.

### 2026-12-06 — Milestone 4.1: Catalogue UX Refinement completed & verified
- **Scope completed:**
  - Separated collection filter architecture into `Plant Type`, `Suitable For` (`beginner-friendly`, `pet-friendly`, `balcony-friendly`), `Sunlight`, `Price (Demo INR)`, and `Availability` with multi-select checkboxes, CSV URL state persistence (`?type=`, `?suitable=`, `?sunlight=`, `?price=`, `?inStock=1`), and clear-all-filters action.
  - Hardened pagination/Load More with `deduplicateById`, accurate `"Showing X of Y demo items"` counts, preserved sort/filter state, and keyboard focus management on newly loaded items.
  - Added per-card `CardWishlistButton` (`44x44px`, `aria-pressed`) alongside shortened `QuickAdd` labels inside aligned `.product-card-footer` / `.product-card-actions` containers with consistent 4:5 image aspect ratios.
  - Marked PDP spec labels `(demo)` and care labels `(reference)`, added `.pdp-confirmation-note`, and documented per-product confirmation fields in [OWNER_INPUTS.md](OWNER_INPUTS.md).
- **Executed checks (post-final edit):**
  - `cd apps/storefront && npm run typecheck && npm run lint && npm test` -> `0` TS errors, `0` ESLint errors/warnings, `8/8` tests passed.
  - `npm --prefix apps/storefront run build` -> passed (`46/46` routes).
  - Headless Chrome CDP browser audit + screenshot inspection across `/`, `/collections/indoor-plants`, `/collections/all`, and `/products/areca-palm` at `1440px`, `1024px`, `768px`, `390px`, and `360px` -> `0` overflow, `0` `<44px` targets, `0` console errors, `0` unexpected HTTP failures.
  - Offline sandbox constraint: `impeccable` CLI and `playwright` npm download unavailable offline; verified directly via headless Chrome CDP and manual screenshot inspection.
- **Remaining / next:** Collect owner-verified plant attributes/pricing/stock (`OWNER_INPUTS.md`) and authentic nursery photography (`docs/photography-replacement-checklist.md`) before starting Phase 2 backend integration (Medusa 2 + PostgreSQL, Shipmozo, Razorpay test mode, WhatsApp Business).

### 2026-12-07 — Final storefront regression audit completed (46 routes)
- **Fixes implemented:** Switched collection filter/sort/pagination URL updates from `router.replace` to `router.push` so Browser Back/Forward preserves filter history; fixed `ixora-dwarf`, `terracotta-planter-trio`, and `parlour-palm` image alt/label mismatches in `seed.ts` (backed by new unit assertions); fixed collection heading hierarchy (`h2.sr-only`); added focus restoration on `/cart` row removal and `wishlist-card` `.product-card-footer` alignment; raised `.filter-option`, `.article-toc-card a`, and `.icon-button` targets to `44px`.
- **Executed verification (post-final edit):**
  - `npm --prefix apps/storefront run typecheck && npm --prefix apps/storefront run lint && npm --prefix apps/storefront test` -> `0` TS errors, `0` ESLint errors/warnings, `8/8` unit tests passed.
  - `npm --prefix apps/storefront run build` -> passed (`46/46` routes).
  - Headless Chrome CDP regression audit (`.impeccable/review/final-audit/` + `final-audit.mjs` on `next start --port 3128`): verified all `42` live routes (`200`), `4` `404` error routes, all 12 cross-feature workflows, `12/12` product data checks, `8/8` learning guides, `6/6` policy pages, and `5` viewports (`1440px`, `1024px`, `768px`, `390px`, `360px`) with `0` console errors, `0` hydration warnings, `0` unexpected HTTP failures, and `0` horizontal overflow.
- **Next milestone recommendation:** Freeze Phase 1 UI work and complete owner content/media handoff (`OWNER_INPUTS.md` + `docs/photography-replacement-checklist.md`), then begin **Phase 2A — Medusa 2 + PostgreSQL catalogue, variant stock, and care profile slice** alongside real SKU photography.

### 2026-12-07 — Phase 2A · Medusa 2 + PostgreSQL catalogue & inventory integration completed
- **Completed:**
  - Created Medusa 2 backend (`@medusajs/medusa@2.23.2`) under `apps/backend/` backed by local PostgreSQL 15 (`nursery_medusa`) while preserving `apps/storefront/` intact.
  - Built isolated custom module `plantCareModuleService` (`PlantCareProfile` DML model + `Migration20261206192818.ts`) linked to core `Product` via `defineLink` (`src/links/product-plant-profile.ts`), Zod schema (`src/lib/plant-care-validation.ts`), `upsertPlantCareProfileWorkflow`, `createProductsWorkflow` / `updateProductsWorkflow` hooks, Admin endpoint `/admin/products/:id/plant-profile`, public `/health` check, and Admin UI widget (`Nursery Plant & Care Profile`).
  - Seeded idempotent India (`inr`) Storefront, `India` region, `Default Sales Channel`, `Nursery Main Greenhouse` stock location, 6 business categories, 2 collections, 12 demo SKUs (`NUR-*`) with `PlantCareProfile` records (`is_demo: true`), and Publishable API Key via `npm --prefix apps/backend run seed`.
  - Connected `apps/storefront/lib/catalogue/repository.ts` to live Medusa Store API via server-side `@medusajs/js-sdk` (`medusa-client.ts`, `medusa-adapters.ts`, `MEDUSA_BACKEND_URL`, `MEDUSA_PUBLISHABLE_KEY`, `MEDUSA_TIMEOUT_MS`), rendering `CatalogueUnavailableState` explicitly when Medusa is unavailable (`CATALOGUE_DEMO_FALLBACK=false`) and keeping browser bundles free of secrets.
  - Added architectural and integration documentation: [ARCHITECTURE.md](ARCHITECTURE.md), [API_INTEGRATIONS.md](API_INTEGRATIONS.md), and [README.md](README.md).
- **Executed checks (post-final edit):**
  - `npm --prefix apps/backend run typecheck && npm --prefix apps/backend run lint && npm --prefix apps/backend run build` -> `0` TS errors, `0` lint issues, backend + Admin frontend compiled cleanly.
  - `npm --prefix apps/storefront run typecheck && npm --prefix apps/storefront run lint && npm --prefix apps/storefront test && npm --prefix apps/storefront run build` -> `0` TS errors, `0` ESLint issues, `10/10` unit tests passed, `next build` cleanly built `23/23` routes; `.next/static/` scan confirmed `0` exposed secrets.
  - Headless Chrome CDP + API E2E verification (`verify-phase2a-slice.mjs` on `:9000` + `:3129`) -> `/health` (`database: "connected"`), CORS origin allow/deny check, temp product creation via `POST /admin/products` with `additional_data.plant_care_profile` exposed immediately on Store API & PDP, Admin widget UI inspection (`medusa-admin-areca-widget.png`), live Areca Palm stock (`5 -> 11 -> 5`) & height update propagation across `/products/areca-palm`, `/collections/palm-trees`, and `/`, plus `404` on `/products/nonexistent-plant`.
  - Unreachable-backend check (`MEDUSA_BACKEND_URL=http://127.0.0.1:9999`, `CATALOGUE_DEMO_FALLBACK=false`) -> `/`, `/collections/palm-trees`, and `/products/areca-palm` rendered `Nursery catalogue temporarily unavailable` cleanly without falling back to static products.
- **Unrun / next:** Medusa core Jest integration/unit test suites (`test:unit`, `test:integration:*`) were not used in favor of live PostgreSQL + API/CDP vertical slice verification; Razorpay, Shipmozo/Blue Dart, WhatsApp, and real cart/order checkout remain deferred to Phase 2B+. Owners still need to replace seeded demo SKUs and placeholder media (`OWNER_INPUTS.md`).

Update this log when a milestone is reached, a blocker changes, or new verification evidence becomes available.
