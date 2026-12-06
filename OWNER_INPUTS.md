# Owner Inputs Required Before Live Storefront Launch

All business identity, contact, legal, logistics, catalogue, and media facts below remain open or in draft state. Do not replace preview/draft labels or launch live payments/shipping until the owner confirms each item.

## 1. Brand, Legal Entity & Contact

- [ ] **Final storefront brand name and domain** (currently placeholder `Nursery` / `localhost:3000`).
- [ ] **Legal entity name & registration type** (sole proprietorship, partnership, LLP, or private limited).
- [ ] **GSTIN** and tax invoice requirements (HSN/SAC rules for live plants vs. ceramic/terracotta planters).
- [ ] **Physical nursery & dispatch address** (for `/contact`, `/terms`, invoices, and courier pickup).
- [ ] **Customer support email address** (and transactional sender domain).
- [ ] **Support phone number & working hours** (for `/contact` and order support).
- [ ] **WhatsApp Business phone number & opt-in workflow** (for Phase 2 support and optional care reminders).
- [ ] **Grievance Officer name and contact** (required for Indian e-commerce `/privacy` compliance).

## 2. Catalogue & Photography

- [ ] **Verified SKU export** from Amazon/Flipkart/Meesho or nursery master sheet: exact SKU names, botanical names, heights, pot sizes, variants, selling prices, MRP, and safety stock rules.
- [ ] **Per-product field confirmation** for every field currently populated with demo/reference values (managed in Medusa Admin under Products + the `Nursery Plant & Care Profile` widget, originally seeded from `apps/storefront/lib/catalogue/seed.ts`):
  - `name` and `botanicalName` (confirm exact cultivar/species sold)
  - `category` / `categories` and `plantTypes` / `suitableFor` tags (`beginner-friendly`, `pet-friendly`, `balcony-friendly`)
  - `price` and `compareAtPrice` (MRP)
  - `stockStatus` and `stockQuantity` (real live stock & safety thresholds)
  - `plantHeight`, `potSize`, `plantStage`, and `propagationMethod` (actual dispatch measurements)
  - `sunlight`, `sunlightLabel`, `watering`, `soil`, `fertiliser`, `floweringSeason`, `fruitingSeason`, `difficulty`, and `careRecommendations` (nursery-approved horticulture guidance)
  - `images` (dedicated SKU photographs showing full plant, pot, and dispatch height)
- [ ] **Stock synchronization ownership**: decide source of truth between direct storefront (Medusa) and marketplaces.
- [ ] **Category taxonomy sign-off**: confirm final names (`Palm Trees`, `Ornamental Plants`, `Indoor Plants`, `Outdoor Plants`, `Fruit Plants`, `Plant Add-ons`).
- [ ] **Approved nursery photography** for every placement in [docs/photography-replacement-checklist.md](docs/photography-replacement-checklist.md) with commercial usage rights.
- [ ] **Verified customer reviews & testimonials** (with customer consent and moderation workflow).

## 3. Shipping, Packing & Policies (for `/shipping` & `/returns`)

- [ ] **Serviceable PIN codes & courier partners**: Shipmozo onboarding and Blue Dart live-plant coverage rules.
- [ ] **Shipping fee structure**: flat rate, weight/volumetric box pricing, or verified promotional thresholds.
- [ ] **Dispatch schedule & handling time**: cutoff times, non-dispatch days (e.g., before weekends/holidays), and regional transit ranges.
- [ ] **Live-plant packaging standards** and any seasonal heat/monsoon restrictions.
- [ ] **Transit-damage & replacement policy**: reporting window after delivery, photo/unboxing evidence requirements, replacement vs. refund eligibility.
- [ ] **Cancellation window & refund timelines** (aligned with Razorpay capture/refund rules).
- [ ] **Payment options**: UPI, Cards, Netbanking, Wallets, and decision on whether Cash on Delivery (COD) is in scope.

## 4. Legal, Marketing & Operations

- [ ] **Legal review** of `/privacy` and `/terms` drafts (including governing jurisdiction).
- [ ] **Newsletter / ESP service** (`NEWSLETTER_WEBHOOK_URL` or provider API) for `/api/newsletter`.
- [ ] **Analytics & consent policy** (GA4 / Meta Pixel IDs and cookie banner policy).
- [ ] **Horticultural review** of `/learn/[slug]` plant care articles before removing general-guidance disclaimer.
