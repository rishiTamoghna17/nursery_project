# Review

## 6 December 2026 · Documentation baseline

The product brief has been captured. The architecture and launch sequence are ready for stakeholder review. Hosting and launch scope remain open.

| Review area | Evidence needed |
| --- | --- |
| Catalogue and inventory | Verify a sample from catalogue import through variants and reservation. Decide how direct and marketplace stock stay consistent. |
| Fulfillment | Confirm pincode eligibility, price and shipping rules, and damage or replacement handling. Check how these appear before payment. |
| Payments | In test mode, verify success, failure, abandonment, delayed and repeated events, refunds, and Admin reconciliation. |
| Design and accessibility | Review rendered mobile and desktop journeys with representative photography and long content. Check keyboard and screen reader behavior, focus around sticky controls, zoom and reflow, reduced motion, and contrast. |
| Performance and operations | Measure storefront and checkout in staging. Verify recovery from a backup, observability for payment and order failures, and the deployment rollback path. |

## 6 December 2026 · Master assignment review

The specification now defines brand, typography, component behavior, responsive rules, and acceptance criteria. The proposed shopping and care journey is documented. The workspace contains no implemented routes.

| Severity | Route | Evidence and recommendation | Status |
| --- | --- | --- | --- |
| High | All planned routes | No package manifest, application source, Git metadata, or runnable server. Establish the local Next.js storefront baseline after authorization. | Open |
| Medium | Homepage, category, product | The supplied text describes Praakruthi. Reference screenshots and approved nursery photography were unavailable. Obtain these for visual comparison and live catalogue review. | Open |
| Medium | Homepage | Existing comps explore care-led structures. The latest brief specifies a split hero and a clear Shop Now action. Use a revised comp for implementation. | Open |
| Medium | Shared tokens | The initial secondary color measured 4.19:1 on pale sage for normal text. The revised semantic muted color measures 5.40:1 on sage. | Documented fix verified by calculation. Rendered state pending. |

Typography, homepage composition, category and product behavior, mobile and tablet layouts, accessibility, performance, SEO, interaction states, and browser compatibility still require a rendered review. TypeScript, lint, unit tests, production build, Impeccable critique and polish, and Web Interface Guidelines route audit await runnable code.

The foundation verification checks document presence, internal links, product schema, design frontmatter, workflow JSON, and the three installed skill names. For each future finding, record severity, route, evidence, fix, and verification status.

## 6 December 2026 · Milestone 2 homepage review

Route reviewed: `/`. The nursery-specific photography, Newsreader headings, sage navigation, and care preview give the homepage a consistent identity. The split hero reads side by side at 1440px and 768px and stacks in reading order at 390px. The category grid uses six, three, and two columns respectively. Product cards and the footer reflow without horizontal overflow.

Impeccable critique used two independent assessments. The initial design review scored 27/40 and found one P1 browsing problem and no blockers. The source detector scanned six files with no matches. Rendered detector checks at 1280px and 390px flagged the specified ivory background and editorial italic accent, plus real placeholder contrast and mobile wrapping advisories. The in-app browser host was unavailable for overlays. Headless Chrome screenshot capture and Playwright provided browser evidence.

| Severity | Location | Evidence and resolution | Verification |
| --- | --- | --- | --- |
| High | `app/page.tsx` category showcase | Category navigation led to passive tiles. Added direct links to related examples or care guidance and identified the hero's content as a preview. | Tested homepage anchors and navigated to a category and product-care destination in Chrome. |
| Medium | `app/globals.css` header | At 390px the wordmark crowded Search. Reduced the mobile wordmark and wrapped controls below 380px. | Inspected final mobile screenshot and checked bounding boxes at 390px and 360px. |
| Medium | `components/storefront-tools.tsx` | Closing a navigation dialog could return keyboard focus to the opener. Added destination focus and clearer search and wishlist feedback. | Chrome verified keyboard opening, Escape and opener focus, navigation and target focus, no results and reset, and wishlist toggles. |
| Medium | `app/globals.css` newsletter | Initial review measured placeholder contrast at 3.1:1 against white. Applied the documented muted text token. | Reviewed final capture and ran axe. |
| Medium | `app/page.tsx` reviews | Disclosure followed the fictional review. Moved it before the quotation. | Verified final captures. |
| Low | `app/icon.svg` | Chrome reported a missing resource in the initial production check. Added an original botanical favicon. | Final production browser run reported no console errors or failed HTTP responses. |
| Medium | Homepage content | Catalogue, bestseller rankings, approved images, verified reviews, and owner contact and policy details are pending. | Open. See the [asset replacement list](apps/storefront/PHOTOGRAPHY.md). |

Production Chrome captures were opened and inspected at [1440px](.impeccable/review/milestone-2/final-1440.png), [768px](.impeccable/review/milestone-2/final-768.png), and [390px](.impeccable/review/milestone-2/final-390.png). Playwright verified local response status, fonts, image decoding, anchors, focus order and restoration, bag detour, and invalid and valid newsletter states. Axe reported zero violations for the enabled WCAG tags on the homepage at those three widths. These checks do not replace manual screen-reader or cross-browser review.

The page has a title, description, and preview `noindex` metadata. Responsive images reserve space and use Next.js optimization. Field performance and indexing coverage are outside this preview. Vercel Web Interface Guidelines review covered the homepage, tools, newsletter, photo component, layout, and stylesheet. Native controls provide keyboard behavior. Dialog state and the local wishlist remain visit-scoped, while browse destinations use URL fragments. No component test suite is configured.

## 6 December 2026 · Milestone 2.1 homepage quality refinement and functional verification

Route reviewed: `/` (plus URL-backed browse and detail states `/?browse=...#catalogue` and `/?plant=...#plant-details` and `POST /api/newsletter`).

### Issues discovered and resolved

| Severity | Location | Issue discovered | Change implemented | Verification |
| --- | --- | --- | --- | --- |
| High | `app/page.tsx`, `components/storefront-tools.tsx` | Workspace had half-migrated `lib/home-content.ts` (removed `category` and `PlantId`, added `categories`, `collections`, `price`, `mrp`, `stock`), causing 3 TypeScript compile errors and leaving Best Sellers without prices, descriptions, availability, Quick Add, or detail links. | Wired `ProductCard`, `CatalogueSection`, and `ProductPreview` into `app/page.tsx`; exported `PlantId`, `approved()`, and `resolveBrowse()` in `lib/home-content.ts`. | `npm run typecheck`, `npm run lint`, and `npm run build` passed with 0 errors and 0 warnings. |
| High | `app/page.tsx` categories & featured collections | Category tiles only linked the small sub-link (`See Areca Palm`) without showing descriptions; Featured Collections referenced removed `item.category` and weren't full-card links to product listings. | Converted all 6 category cards and both Featured Collections (`The Indoor Edit`, `A Balcony in Bloom`) into single accessible `<Link>` cards leading to `/?browse=...#catalogue` with filtered demo listings and filter pills. | Headless Chrome verified clicks on `Palm Trees`, `The Indoor Edit` (3 items), and `A Balcony in Bloom` (3 items). |
| High | `components/storefront-tools.tsx`, `components/preview-cart.tsx` | Shopping Bag dialog ignored `CartContents` and showed a static empty message; `Wordmark` used `#top` instead of returning to `/`; Search entries used dead hash anchors instead of `productHref`/`browseHref`; Wishlist state wasn't shared with product previews. | Connected `CartContents` and session-persisted bag/wishlist state (`PreviewCart`), added header item count badges, updated `Wordmark` to `<Link href="/">`, wired Search form submit/clear/no-results recovery to real listing and detail URLs, and added useful preview links inside Account. | Headless Chrome verified Quick Add (`₹549` -> `₹1,098`), Sold Out disabled state, Wishlist toggle, Search focus/filter/Escape restore, Account disclosure, Logo return to `/`, and mobile menu navigation. |
| High | `components/newsletter.tsx`, `app/api/newsletter/route.ts` | Newsletter only relied on native browser validation and had no loading, error, or backend-honesty state. | Added `noValidate` client + server email validation (retaining entered text on error), loading state (`Subscribing…`), `aria-invalid`/`aria-describedby`/`aria-live` feedback, and `POST /api/newsletter` returning `503` until `NEWSLETTER_WEBHOOK_URL` is configured. | Headless Chrome verified empty error, invalid-email error with preserved input, and honest `503` unconfigured message with preserved email. |
| Medium | `app/globals.css`, `components/catalogue-preview.tsx` | Missing styles for product cards, detail spotlight, filter pills, and bag rows; tablet (`768px`) product grid jumped to 4 cramped columns; disabled `Sold Out` button used low-contrast opacity (`3.84:1`); `#plant-details` shared `.pale` background directly above `#best-sellers`. | Adjusted `.product-grid` to 2 columns at `768px` and 4 columns at `1024px+`; styled disabled `Sold Out` with high-contrast `--line`/`--text-muted`; placed `#plant-details` on `--surface` with `border-block: 1px solid var(--line)`; aligned product card arrows inline. | Inspected full-page screenshots at `1440px`, `1024px`, `768px`, `390px`, and `360px` plus open browse+detail view. |
| Medium | `docs/photography-replacement-checklist.md`, `apps/storefront/PHOTOGRAPHY.md` | Photography replacement checklist lived only in `apps/storefront/PHOTOGRAPHY.md` rather than `docs/`, and `home-content.ts` lacked an `approved()` helper. | Created `docs/photography-replacement-checklist.md`, linked `apps/storefront/PHOTOGRAPHY.md`, and added `approved()` in `lib/home-content.ts` so SKU/editorial swaps require zero component edits. | Verified `Placeholder image` labels appear on all placeholder images and disappear when `kind === "approved"`. |

### Desktop and mobile verification results

Verified against production build (`next start --port 3123`) in headless Google Chrome via CDP:

| Viewport | `clientWidth` / `scrollWidth` | Overflow | Header overlap | Nav rows | Category card widths | Product card widths | Targets `< 44px` | Broken images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `1440×900` | `1440 / 1440` | None | None | 1 | `207px` (6 cols) | `312px` (4 cols) | 0 | 0 |
| `1024×900` | `1024 / 1024` | None | None | 1 | `144px` (6 cols) | `218px` (4 cols) | 0 | 0 |
| `768×1024` | `768 / 768` | None | None | Mobile menu | `229px` (3 cols) | `352px` (2 cols) | 0 | 0 |
| `390×844` | `390 / 390` | None | None | Mobile menu | `173px` (2 cols) | `173px` (2 cols) | 0 | 0 |
| `360×800` | `360 / 360` | None | None | Mobile menu | `158px` (2 cols) | `158px` (2 cols) | 0 | 0 |

Console errors: `0`. Unexpected HTTP `>= 400` responses: `0` (excluding intentional `503` on unconfigured `/api/newsletter`). Visual screenshots saved in `.impeccable/review/milestone-2.1/` (`home-1440.png`, `home-1024.png`, `home-768.png`, `home-390.png`, `home-360.png`, `browse-and-detail-1440.png`).

### Checks run and remaining issues

- **Static & build checks:** `npm --prefix apps/storefront run typecheck` (passed), `npm --prefix apps/storefront run lint` (passed, 0 errors/0 warnings), `npm --prefix apps/storefront run build` (passed).
- **Unrun checks:** No unit/component test runner (Vitest/Jest) or standalone `playwright` npm package is installed in `apps/storefront`; automated browser checks used headless Google Chrome via CDP, and the `impeccable` CLI engine (`0.1.36`) could not download inside the offline sandbox. Manual screen-reader (VoiceOver) and physical mobile touch testing remain recommended before launch.
- **Remaining open items (out of scope for Milestone 2.1):** Real nursery catalogue SKUs, prices, stock, verified customer reviews, approved nursery photography (`docs/photography-replacement-checklist.md`), mailing list backend (`NEWSLETTER_WEBHOOK_URL`), dedicated `/collections/[slug]`, `/products/[slug]`, `/learn`, cart/checkout/account pages, and Medusa/Razorpay/Shipmozo/WhatsApp integrations.

## 6 December 2026 · Milestone 3 category listing and product detail review

Routes reviewed: `/collections/indoor-plants`, `/collections/flowering-plants`, `/products/areca-palm`, `/products/hibiscus`, and updated links/redirects on `/`.

### Issues discovered and resolved

| Severity | Location | Issue discovered | Change implemented | Verification |
| --- | --- | --- | --- | --- |
| High | `app/collections/[slug]/page.tsx` | `CollectionBrowser` calls `useSearchParams()` inside a statically pre-rendered dynamic route, which requires a `<Suspense>` boundary in Next.js 16 production builds. | Wrapped `<CollectionBrowser />` in `<Suspense>` inside `app/collections/[slug]/page.tsx`. | `npm run build` compiled and statically generated 27/27 routes cleanly. |
| Medium | `components/collection-browser.tsx` | ESLint `react-hooks/set-state-in-effect` flagged synchronizing `searchInput` state from `qParam` inside `useEffect`. | Bound the collection search input directly to URL `searchParams` (`qParam`) with `router.replace`. | `npm run lint` passed with 0 errors and 0 warnings. |
| Medium | `components/product-gallery.tsx` | Lazy-loaded `.pdp-zoom-photo` inside the closed `<dialog>` remained un-decoded (`naturalWidth === 0`) on initial PDP load at `1440px`. | Mounted the enlarged `<BotanicalPhoto />` only when `zoomOpen` is `true`. | Re-tested `/products/areca-palm` in Chrome at `1440px`, `768px`, and `390px`: `0` broken or un-decoded images. |
| Low | `app/globals.css` | `.product-title` using `inline-flex` placed the `↗` icon on the first line edge when multi-word plant names (`Monstera Deliciosa`) wrapped at `390px`. | Switched `.product-title` to block/inline text flow with an inline-block arrow so `↗` stays attached to the final word. | Visually confirmed in [collection-indoor-390.png](.impeccable/review/milestone-3/collection-indoor-390.png). |

### Route & responsive verification matrix

Verified against production build (`next start --port 3124`) in headless Google Chrome via CDP:

| Route | `1440×900` | `768×1024` | `390×844` |
| --- | --- | --- | --- |
| `/collections/indoor-plants` | `1440/1440`, 0 overflow, 0 broken imgs, sidebar + 3-col grid | `768/768`, 0 overflow, 0 broken imgs, mobile filter btn + 2-col grid | `390/390`, 0 overflow, 0 broken imgs, filter drawer + 2-col grid |
| `/collections/flowering-plants` | `1440/1440`, 0 overflow, canonical `/collections/ornamental-plants` | `768/768`, 0 overflow, 0 broken imgs | `390/390`, 0 overflow, 0 broken imgs |
| `/products/areca-palm` | `1440/1440`, 0 overflow, 0 broken imgs, gallery + specs + care | `768/768`, 0 overflow, 0 broken imgs | `390/390`, 0 overflow, 0 broken imgs |
| `/products/hibiscus` | `1440/1440`, 0 overflow, `Sold Out` disabled, flowering profile shown | `768/768`, 0 overflow, 0 broken imgs | `390/390`, 0 overflow, 0 broken imgs |

Interactive checks passed in headless Chrome: legacy `/?browse=indoor` -> `/collections/indoor-plants` and `/?plant=areca-palm` -> `/products/areca-palm` redirects; Load More (`4 -> 6` items); sort (`price-asc`); URL filter (`?sort=price-asc&price=under-350`); empty filter state + `Reset All Filters`; mobile filter drawer open/close & focus return; PDP gallery thumbnail switch + Enlarge modal open/close; quantity increment + Add to Demo Bag (badge `2`); Wishlist toggle (`aria-pressed="true"`); invalid (`123`) & valid (`560001`) PIN-code preview; `0` console errors and `0` HTTP `>= 400` responses. Visual captures saved in `.impeccable/review/milestone-3/`.

### Static checks & remaining items

- **Checks passed:** `npm --prefix apps/storefront run typecheck`, `npm --prefix apps/storefront run lint`, `npm --prefix apps/storefront test` (5/5 unit tests in `lib/catalogue/repository.test.ts`), and `npm --prefix apps/storefront run build`.
- **Unrun / unavailable checks:** `impeccable` CLI engine (`0.1.36`) could not download offline; manual VoiceOver and physical mobile touch review remain recommended.
- **Outstanding items:** Demo seed fixtures (`isDemo: true`) and placeholder photos remain in place until verified nursery inventory, photography, policies, and Medusa/Shipmozo/Razorpay/WhatsApp integrations are added in later phases. Also `/learn`, `/cart`, `/checkout`, `/account`, and policy routes belong to the remaining Phase 1 work.

## 6 December 2026 · Complete storefront quality audit

Comprehensive pre-backend audit of `/` (homepage), all 10 `/collections/[slug]` routes (`palm-trees`, `ornamental-plants`, `indoor-plants`, `outdoor-plants`, `fruit-plants`, `plant-add-ons`, `indoor-edit`, `balcony-in-bloom`, `flowering-plants`, `all`), all 12 `/products/[slug]` routes, and 404 error states.

### Issues discovered and resolved

| Severity | Route / Location | Evidence | Corrective action | Verification result |
| --- | --- | --- | --- | --- |
| High | `/` (`app/page.tsx`, `app/globals.css`) | Customer Reviews section still displayed a fictional quotation (`“I finally knew which plant to put by my balcony door.”`) even though no real reviews exist yet. | Removed the fictional quotation markup and `.sample-quote` styles; replaced with an explicit notice stating no unverified testimonials or ratings are shown in the preview. | Verified in Chrome (`hasFictionalQuote: false`, `hasReviewNotice: true`) and [home-1440.png](.impeccable/review/audit/home-1440.png). |
| Medium | `/collections/*`, `/products/*`, `/_not-found` (`app/not-found.tsx`) | Missing custom 404 page; invalid slugs rendered Next.js's bare default 404 screen without storefront navigation or recovery links. | Created branded `app/not-found.tsx` with `SiteHeader`, `SiteFooter`, clear `h1`, and recovery links to `/` and `/collections/all`. | Tested `/collections/nonexistent`, `/products/nonexistent`, and `/random-missing-route` in Chrome: HTTP `404`, custom heading rendered, recovery link present ([not-found-1440.png](.impeccable/review/audit/not-found-1440.png)). |
| Medium | `/`, `/collections/[slug]` (`app/page.tsx`, `catalogue-preview.tsx`, `seed.ts`) | Category, collection, and product card photos passed `decorative` (`alt=""`), hiding visual plant descriptions from screen-reader image navigation and automated alt audits. | Removed `decorative` on category, collection, and product card images and refined `photos.*` alt descriptions in `seed.ts` to describe the visual specimen/planter concisely without duplicating card titles. | Chrome audit checked all 23 live routes: `missingAltRoutes: []`; unit test asserts `alt.trim().length > 10` on all 12 demo products. |
| Medium | `docs/photography-replacement-checklist.md`, `apps/storefront/PHOTOGRAPHY.md` | Checklist still pointed to `lib/home-content.ts` and only covered 7 Milestone 2.1 items, omitting the 5 Milestone 3 demo SKUs and full 10-asset inventory. | Updated both documents with the complete 10-file placeholder asset inventory (`public/botanical/*.webp`) and 22-placement checklist referencing `lib/catalogue/seed.ts`. | Verified every file in `apps/storefront/public/botanical/` and every SKU/category/collection placement is listed. |
| Low | All routes (`next.config.ts`) | Chrome logged `404 /favicon.ico` alongside `/icon.svg`. | Added `/favicon.ico` -> `/icon.svg` redirect in `apps/storefront/next.config.ts`. | Re-ran Chrome audit across all 23 routes: `unexpectedFailures: []`, `consoleErrors: []`. |
| Low | `/products/[slug]`, `/collections/[slug]` (`product-purchase.tsx`, `globals.css`) | Quantity stepper displayed `1` when remaining demo stock in session was `0`; mobile `.filter-option` (`36px`) and `.filter-chip` (`36px`) fell below the `44px` mobile touch target; `.pdp-spec-row` label column was tight at `360px`. | Updated stepper readout to `0` when `remaining <= 0`; raised `.filter-drawer .filter-option` and `.filter-chip` to `44px` min-height; adjusted `.pdp-spec-row` to `minmax(104px, 150px) 1fr`. | Chrome audit measured `smallTargets: 0` at `1440px`, `1024px`, `768px`, `390px`, and `360px`; `drawerOptionHeight: 59px` at `360px`. |

### Full route, responsive & interaction verification

- **Routes checked (`23/23` HTTP `200`, `0` horizontal overflow):** `/`, all 6 category pages, `indoor-edit`, `balcony-in-bloom`, `flowering-plants`, `all`, and all 12 `/products/[slug]` pages. Plus `3/3` invalid routes returned HTTP `404` with the branded recovery page.
- **Responsive matrix (`1440px`, `1024px`, `768px`, `390px`, `360px`):** Tested `/`, `/collections/indoor-plants`, `/collections/plant-add-ons`, `/products/areca-palm`, and `/products/ceramic-planter` across all 5 widths (`0` horizontal overflow, `0` broken images, `0` interactive targets `< 44px`).
- **Interactions tested live in Chrome:** Quick Add (`₹549` -> `₹1,098`), Sold Out disabled button (`Hibiscus`), Shopping Bag `+`/`−`/`Clear Demo Bag`, Wishlist toggle & badge sync, Search filter & Escape focus restoration, Mobile menu & mobile filter drawer at `360px`, Collection sorting (`price-desc`) & sunlight filtering, and Newsletter empty/invalid/`503` unconfigured validation states.
- **Static & build checks after final edit:** `npm --prefix apps/storefront run typecheck` (passed), `npm --prefix apps/storefront run lint` (passed), `npm --prefix apps/storefront test` (`6/6` tests passed), `npm --prefix apps/storefront run build` (passed, `27/27` routes).
- **Unrun / unavailable checks:** `playwright` npm package and `impeccable` CLI binary (`0.1.36`) are unavailable offline; manual VoiceOver and physical device touch testing remain recommended.
- **Remaining work:** Real nursery photography and verified catalogue/pricing/policies (`docs/photography-replacement-checklist.md`), `/learn` plant care guides, prototype `/cart`, `/checkout`, `/account`, and policy pages, followed by Medusa, Shipmozo, Razorpay, and WhatsApp integrations.

## 6 December 2026 · Milestone 4 customer shopping experience review

Routes reviewed: `/cart`, `/checkout`, `/wishlist`, `/account`, `/learn`, all 8 `/learn/[slug]` guides, `/about`, `/contact`, `/shipping`, `/returns`, `/privacy`, `/terms`, `/learn/missing-guide` (`404`), plus regression checks on `/`, `/collections/indoor-plants`, and `/products/areca-palm`.

### Issues discovered and resolved

| Severity | Route / Location | Evidence | Corrective action | Verification result |
| --- | --- | --- | --- | --- |
| Medium | `/shipping`, `/returns`, `/privacy`, `/terms`, `/about`, `/contact`, empty `/cart` (`app/globals.css`) | On short pages whose content height was less than the `900px` desktop viewport, the dark green `.footer` stopped mid-page leaving `#F8F7F0` ivory canvas below it ([shipping-1440.png](.impeccable/review/milestone-4/shipping-1440.png)). | Set `#top { min-height: 100dvh; display: flex; flex-direction: column; }` and `#main { flex: 1 0 auto; }` so the footer always anchors cleanly to the bottom edge. | Rebuilt, re-verified, and visually inspected updated [shipping-1440.png](.impeccable/review/milestone-4/shipping-1440.png). |

### Verification summary (after final edit)

- **Routes verified (`22/22` HTTP `200`, `0` horizontal overflow, single-row desktop nav at `1440px` and `1024px`):** `/`, `/collections/indoor-plants`, `/products/areca-palm`, `/cart`, `/checkout`, `/wishlist`, `/account`, `/learn`, all 8 `/learn/[slug]` guides, `/about`, `/contact`, `/shipping`, `/returns`, `/privacy`, and `/terms`. `/learn/missing-guide` returned HTTP `404` with the custom botanical 404 screen.
- **Responsive matrix (`1440px`, `1024px`, `768px`, `390px`, `360px`):** Tested `/cart`, `/checkout`, `/wishlist`, `/account`, `/learn`, `/learn/beginner-gardening`, and `/shipping` across all 5 widths (`0` horizontal overflow, `0` interactive targets `< 44px`).
- **Interactions tested live in Chrome:** Empty states (`/cart`, `/checkout`, `/wishlist`); Quick Add -> `localStorage` cart persistence across page reload -> quantity increment (`₹1,397`, `−₹400` discount) -> item removal -> synced header bag drawer (`2 items · Demo subtotal ₹1,098`); checkout validation (9-item Error Summary on blank submit, invalid mobile `12345` & PIN `123` inline errors, valid submission showing honest prototype validation banner without placing an order); wishlist persistence across reload and removal; account Sign In/Register tab switching and disabled-auth notice.
- **Static & build checks:** `npm --prefix apps/storefront run typecheck`, `npm --prefix apps/storefront run lint`, `npm --prefix apps/storefront test` (`7/7` tests), `npm --prefix apps/storefront run build` (`46/46` routes).
- **Unrun / unavailable checks:** `playwright` npm package and `impeccable` CLI engine (`0.1.36`) remain unavailable offline; manual VoiceOver and physical device touch review remain recommended.
- **Outstanding dependencies:** Recorded in [OWNER_INPUTS.md](OWNER_INPUTS.md) and [docs/photography-replacement-checklist.md](docs/photography-replacement-checklist.md) ahead of Phase 2 Medusa, Shipmozo, Razorpay, and WhatsApp integrations.

## Milestone 4.1 — Catalogue UX Refinement Verification

### Issues Identified & Resolved

- **Overloaded Attribute Filter Facet (`collections/[slug]` & `components/collection-browser.tsx`, Medium):** Replaced the mixed tag radio filter (`attributes`) with separated **Plant Type** (multi-select checkboxes with OR semantics), **Suitable For** (`beginner-friendly`, `pet-friendly`, `balcony-friendly` multi-select checkboxes with AND semantics), **Sunlight** (multi-select checkboxes with OR semantics), **Price (Demo INR)**, and **Availability** groups, persisted via CSV URL query parameters (`?type=`, `?suitable=`, `?sunlight=`, `?price=`, `?inStock=1`), alongside a clear-all-filters reset.
- **Load More Accuracy, Focus & Deduplication (`lib/catalogue/repository.ts` & `components/collection-browser.tsx`, Medium):** Added `deduplicateById` across paginated results, surfaced explicit `"Showing X of Y demo items (Z in <collection>)"` counts, preserved sort and multi-select filter state across loads and reloads, and transferred keyboard focus to the first newly loaded card after Load More.
- **Card Footer Alignment & Wishlist State (`components/catalogue-preview.tsx` & `components/preview-cart.tsx`, Medium):** Standardized 4:5 portrait framing across all cards, added aligned `.product-card-footer` and `.product-card-actions` containing `<QuickAdd />` (`In Bag · N (+1)` / `Max (N)`) and `<CardWishlistButton />` (`44x44px` `aria-pressed` toggle), and verified clean fit down to `360px`.
- **Demo Spec & Care Accuracy (`app/products/[slug]/page.tsx` & `OWNER_INPUTS.md`, High):** Labelled PDP specs `(demo)` and care items `(reference)`, added `.pdp-confirmation-note` identifying every field requiring owner verification, and added a complete per-product confirmation field checklist in [OWNER_INPUTS.md](OWNER_INPUTS.md).

### Verification Evidence (Milestone 4.1)

- **Static checks & unit tests (`cd apps/storefront && npm run typecheck && npm run lint && npm test`):** `0` TypeScript errors, `0` ESLint errors or warnings, `8/8` unit tests passed (`repository.test.ts` including multi-select `Plant type`, `Suitable for`, `Sunlight`, and pagination deduplication tests).
- **Production build (`npm --prefix apps/storefront run build`):** Passed (`46/46` routes built).
- **Browser audit (`verify-m4.1.mjs` via headless Google Chrome CDP on `/`, `/collections/indoor-plants`, `/collections/all`, and `/products/areca-palm`):** Checked at `1440px`, `1024px`, `768px`, `390px`, and `360px` with `0` horizontal overflow, `0` touch targets under `44px`, `0` console errors, and `0` unexpected HTTP failures. Verified Load More deduplication (`6` unique ascending-priced items on `?sort=price-asc&page=2`, focus on `areca-palm`), multi-select URL persistence (`?sort=price-asc&suitable=beginner-friendly%2Cpet-friendly` -> `Parlour Palm`, `Areca Palm`), card Wishlist/Quick Add state transitions, mobile filter drawer focus restoration, and visual screenshot inspection (`.impeccable/review/milestone-4.1/indoor-1440.png`, `indoor-360.png`, `home-360.png`, `pdp-areca-1440.png`).
- **Unavailable offline tools:** Automated `impeccable` CLI and `playwright` npm package downloads remain unavailable inside the offline sandbox; equivalent checks ran via repository static tools and direct Chrome CDP automation.

## 7 December 2026 · Final storefront regression audit (all 46 routes)

Independent end-to-end regression audit across all 42 live routes (`/`, 10 `/collections/[slug]` routes, 12 `/products/[slug]` routes, `/cart`, `/checkout`, `/wishlist`, `/account`, `/learn`, 8 `/learn/[slug]` guides, and 6 business/policy routes) plus 4 `404` error routes, 12 cross-feature workflows, seeded data integrity, and 5 responsive viewports (`1440px`, `1024px`, `768px`, `390px`, `360px`).

### Defects discovered and fixed during audit

| Severity | Route / Location | Evidence | Corrective action | Verification |
| --- | --- | --- | --- | --- |
| High | `/collections/[slug]` (`components/collection-browser.tsx`) | `updateQuery` and `clearAllFilters` used `router.replace`, overwriting browser history on every filter/sort/Load More action and breaking Browser Back/Forward filter navigation (Cross-feature sequences 9–10). | Switched discrete filter, sort, pagination, and Clear All actions to `router.push(..., { scroll: false })`, keeping `router.replace` only for `q` search typing. | Verified in Chrome CDP (`history.back()` restored `?sort=price-asc&suitable=beginner-friendly` and `[Beginner-friendly]` chip; `history.forward()` restored `parlour-palm`, `areca-palm`). |
| High | `ixora-dwarf`, `terracotta-planter-trio`, `parlour-palm` (`lib/catalogue/seed.ts`) | `ixora-dwarf` reused `photos.ornamental` with hibiscus alt text (`"Coral-red hibiscus blooms..."`); `terracotta-planter-trio` used `photos.addons` stoneware alt without identifying it as a terracotta placeholder; `parlour-palm` shared unmodified Areca alt/label. | Overrode product image `alt` and `label` entries honestly for `ixora-dwarf`, `terracotta-planter-trio`, and `parlour-palm`, plus companion secondary labels on `hibiscus`/`jasmine`; added regression assertions in `repository.test.ts`. | Verified via `npm test` (`8/8` passing) and PDP Chrome inspection across all 12 products (`productDataIssues: []`). |
| Medium | `/collections/[slug]` (`components/collection-browser.tsx`) | Product grid and empty-state headings used `<h3>` directly beneath `<h1>` on mobile/tablet where sidebar `<h2>` is hidden. | Added `<h2 id="collection-products-heading" className="sr-only">{collection.title} items</h2>` inside `.collection-main`. | Verified `headingSkipLive: []` across all 42 live routes. |
| Medium | `/cart`, `/wishlist`, TOC/Filters (`components/cart-page-client.tsx`, `wishlist-client.tsx`, `app/globals.css`) | Removing an item on `/cart` could drop focus from the unmounted row button; `/wishlist` card footers lacked `.product-card-footer`; desktop `.filter-option` and `.article-toc-card a` had `min-height: 40px` (`< 44px`). | Added removal focus management (`focusAfterRemoval`) on `/cart`, wrapped `/wishlist` footer controls in `.product-card-footer`, and set `min-height: 44px` on `.filter-option`, `.article-toc-card a`, and `.icon-button`. | Verified `responsiveIssues: []` (`0` overflow, `0` `<44px` targets across all 5 viewports and `9` representative routes) plus multi-card `wishlist-1440.png`. |

### Executed checks & scope

- **Static & unit tests:** `npm --prefix apps/storefront run typecheck` (`0` errors), `npm --prefix apps/storefront run lint` (`0` errors/warnings), `npm --prefix apps/storefront test` (`8/8` passed).
- **Production build:** `npm --prefix apps/storefront run build` (`46/46` routes built cleanly).
- **Chrome CDP audit (`final-audit.mjs` on `next start --port 3128`):** `42/42` live routes returned HTTP `200`, `4/4` invalid routes returned branded HTTP `404`; `0` console errors, `0` hydration warnings, `0` unexpected HTTP failures, `0` broken images, `0` overflow across `1440px`–`360px`; screenshots inspected in `.impeccable/review/final-audit/`.
- **Not executed / unavailable offline:** Automated `impeccable` CLI and `playwright` npm package downloads unavailable offline; manual VoiceOver screen-reader sweep and physical phone testing remain open before go-live; live commerce integrations (Medusa, Shipmozo, Razorpay, WhatsApp, live ESP webhook) remain intentionally unimplemented (`NOT IMPLEMENTED` until Phase 2).

## 7 December 2026 · Phase 2A Medusa 2 + PostgreSQL integration audit

End-to-end verification of `apps/backend` (Medusa `2.23.2` + PostgreSQL 15 `nursery_medusa`) connected to `apps/storefront` (`Next.js 16.5.0` App Router + `@medusajs/js-sdk` `2.23.2`).

### Defects discovered and resolved during Phase 2A verification

| Severity | Location | Evidence | Corrective action | Verification |
| --- | --- | --- | --- | --- |
| High | `apps/backend/src/api/middlewares.ts` | Registering `allowFields("plant_care_profile", "plant_care_profile.*")` with `method: ["GET"]` sorted it in the `static`/`params` bucket after Medusa core's `validateAndTransformQuery`, causing `GET /store/products*` to strip `plant_care_profile`. | Omitted `method` on `/store/products` and `/store/products/:id` middleware entries so Medusa's `RoutesSorter` schedules `allowFields` in the `global` bucket ahead of query validation. | Verified `/store/products?handle=areca-palm&fields=...,+plant_care_profile.*` returns linked `plant_care_profile` and `/products/areca-palm` renders `Dypsis lutescens`, specs, and Care Profile. |
| High | `apps/backend/src/api/middlewares.ts` | Applying `allowFields("plant_care_profile", "plant_care_profile.*")` globally to `/admin/products` and `/admin/products/:id` turned an unset Admin `queryConfig.allowed` allowlist into a single-relation allowlist, causing Admin `/app/products/:id` `404` and `POST /admin/products` `TypeError` on `variants`. | Removed `allowFields` from `/admin/products` and `/admin/products/:id` (keeping only `additionalDataValidator`), because Admin product queries already allow custom links without field restrictions. | Verified `POST /admin/products` returned `200`, Admin UI widget rendered `#plant-botanical="Dypsis lutescens"` ([medusa-admin-areca-widget.png](.impeccable/review/phase-2a/medusa-admin-areca-widget.png)). |
| Medium | `apps/backend/src/search/helpers/resolve-product-ids.ts` | Deleting a product without category relations could pass undefined arrays during search cleanup. | Added null-safe array guards when resolving product IDs. | Verified clean temp-product creation + deletion (`audit-test-zz-plant`) during E2E run without backend errors. |
| Low | `apps/storefront/components/catalogue-preview.tsx`, `/collections/[slug]`, `/products/[slug]` | `CatalogueUnavailableState` rendered `<h2>` unconditionally even when shown as the primary route view on collection/PDP failures. | Added optional `headingAs` prop (`"h1"` on `/collections/[slug]` and `/products/[slug]`, `"h2"` on `/`). | Unreachable-backend check confirmed `<h1>Nursery catalogue temporarily unavailable</h1>` on `/collections/palm-trees` and `/products/areca-palm`. |

### Executed checks & scope (Phase 2A)

- **Backend static & build (`npm --prefix apps/backend run typecheck && npm run lint && npm run build`):** `0` TS errors, `0` lint issues, backend and Admin builds passed.
- **Storefront checks (`npm --prefix apps/storefront run typecheck && npm run lint && npm test && npm run build`):** `0` TS errors, `0` ESLint issues, `10/10` unit tests passed (`repository.test.ts`), `23/23` Next build routes compiled cleanly; `.next/static/` scan reported `0` leaked server keys/secrets.
- **Live Admin → PostgreSQL → Store API → Storefront E2E (`verify-phase2a-slice.mjs` + Chrome CDP screenshots):** Verified `/health` (`database: "connected"`), strict CORS, Admin widget (`Dypsis lutescens`), live stock update (`5 -> 11 -> 5`) & care-height reflection on `/products/areca-palm`, `/collections/palm-trees`, and `/` ([storefront-areca-updated.png](.impeccable/review/phase-2a/storefront-areca-updated.png)), plus `404` on `/products/nonexistent-plant`.
- **Unreachable backend verification (`MEDUSA_BACKEND_URL=http://127.0.0.1:9999`, `CATALOGUE_DEMO_FALLBACK=false`):** Confirmed `/`, `/collections/palm-trees`, and `/products/areca-palm` display the explicit unavailability alert without silent static fallback.
- **Unrun / deferred:** Medusa Jest suites (`test:unit`, `test:integration:*`) were not run; live checkout cart/orders, Razorpay, Shipmozo/Blue Dart, and WhatsApp remain out of scope for Phase 2A.
