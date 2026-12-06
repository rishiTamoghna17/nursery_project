# Project Plan

Status as of 6 December 2026. Requirements captured. Architecture, launch scope, and deployment recommendations are proposals for review.

## Workspace and storefront milestone

The workspace has a local Git repository, product and design documentation, and an npm-managed Next.js storefront in `apps/storefront`. The written Praakruthi reference is available. Reference screenshots and approved nursery photography have yet to be supplied. The storefront has a homepage, typed preview content, and local preview interactions.

The homepage establishes the strict TypeScript, Tailwind, shared type and color tokens, and split editorial hero baseline. Before the next implementation milestone, verify the catalogue taxonomy and source replacement imagery against [PHOTOGRAPHY.md](apps/storefront/PHOTOGRAPHY.md). Medusa, databases, and live integrations remain scheduled for later phases.

## Launch scope

The proposed launch supports a complete direct purchase. A shopper can find a suitable plant, select a sellable variant, check delivery, pay, receive confirmation, and access care instructions. Start with a verified catalogue, meaningful filters and beginner collections, product detail, cart, checkout, order updates, and WhatsApp support with a confirmed owner. Include pots, accessories, gifts, and seasonal collections where catalogue data is ready.

Start recommendations with curated groupings and explicit care attributes. Prioritize reviews with moderation, component-stock bundles, printed QR rollout, and opt-in reminders after the core purchase flow. Pull individual features into launch when their data and operational workflows are ready. A stable public care URL can launch ahead of printed inserts.

## Proposed architecture

| Boundary | Responsibility |
| --- | --- |
| Next.js storefront | Mobile-first server-rendered catalogue and guides, custom shadcn/ui components, cart and checkout UI, metadata, and analytics instrumentation. Consume the Medusa Store API through a server-side integration where secrets or customer sessions are involved. |
| Medusa 2 modular backend and Admin | Own catalogue, prices, sales channels, inventory reservations, carts, orders, and fulfillment state. Extend through modules and workflows for care profiles, integrations, and later features. Use one deployable codebase with separate API and worker processes for self-hosted production. |
| PostgreSQL and Redis | PostgreSQL is the durable commerce store. Configure production Redis-backed services as appropriate for the chosen deployment. Keep database, API, and worker close together on private networking where supported. |
| Media and integrations | S3-compatible storage and a CDN for responsive product imagery. Isolate Razorpay, shipping, and notifications behind Medusa integration boundaries. Use GA4 and Meta Pixel subject to the agreed consent policy and avoid sending personal data in analytics events. |

Use one GitHub repository with separate storefront and commerce apps, independent build and deploy jobs, and shared types only where both apps need the same contract. Keep payment secrets server-side. Cache public product and guide content with explicit invalidation, and check current price, stock, and delivery on the server at checkout. Keep carts, orders, and payment responses out of shared caches. Start with Medusa Admin plus a care-content editing workflow. Evaluate a CMS or external search after observing editorial needs and catalogue size. [Medusa deployment guidance](https://docs.medusajs.com/learn/deployment/general)

**Catalogue model.** Keep a plant care profile separate from a purchasable SKU. Profiles can be shared across pot and size variants and contain structured light, watering, and difficulty fields. Store variant-specific dimensions, supplied pot, inventory, price, and photos at the appropriate level. Give each published care profile a permanent public identifier so packaging links survive product renames and delisting. Approve care content and claims before publication.

**Payments and orders.** Validate Medusa 2 compatibility in a Razorpay test-mode spike before choosing an existing adapter or writing a custom provider. Create payment orders from server-calculated totals. Verify checkout callbacks and signed raw-body webhooks on the server. Deduplicate events, handle delivery out of order, and reconcile capture and refund against Razorpay. Show a pending state while payment remains unverified. Test retries, duplicate callbacks, late capture, stock changes, and refunds before launch. [Razorpay webhook validation and testing](https://razorpay.com/docs/webhooks/validate-test)

**Operating the store.** Keep staging isolated from production payment keys, customer data, and analytics. Run migrations as a coordinated deploy step. Test restores and record recovery targets, alert on payment and worker failures, and give order support a way to reconcile pending states. Give each material architecture decision a short record with its status, rationale, alternatives, and consequences.

## Hosting shortlist

| Candidate | Cost and maintenance | Performance and scaling |
| --- | --- | --- |
| Vercel Pro storefront + Render commerce in Singapore | Recommended baseline to evaluate. Separate storefront and service bills. Price the API, worker, PostgreSQL, and Redis-compatible store individually. | CDN for public browsing. Place dynamic storefront compute close to commerce and load-test catalogue and checkout from India. [Vercel regions](https://vercel.com/docs/regions) · [Render pricing](https://render.com/pricing) · [Render regions](https://render.com/docs/regions) |
| Vercel Pro storefront + Railway commerce in Singapore | Usage-based alternative. Model the always-on worker and data services, backup and restore ownership, and egress before comparing. | Private regional placement for commerce services. Validate worker responsiveness and database behavior during peak loads. [Railway pricing](https://railway.com/pricing) · [Railway regions](https://docs.railway.com/deployments/regions) |
| Medusa Cloud | Lowest infrastructure maintenance on the shortlist. Published starting prices were USD 99/month for Launch and USD 299/month for Scale at review. Confirm dedicated worker entitlements, staging, overages, and storefront requirements. | Managed deployment and scaling. Confirm the available region and test Indian checkout latency. [Medusa Cloud pricing](https://docs.medusajs.com/cloud/pricing) |

Compare expected and peak monthly spend across compute, data services, staging, media transforms, CDN egress, backups, monitoring, tax, and maintenance time. Measure mobile browsing and p95 cart and checkout requests from representative Indian networks. If an India-only hosting requirement emerges, add an India-region backend candidate and evaluate its operational load separately. Select a provider after a measured staging trial and an agreed budget. [Vercel image optimization pricing](https://vercel.com/docs/image-optimization/limits-and-pricing)

## Open decisions

| Resolve before | Decisions |
| --- | --- |
| Catalogue modeling | Launch assortment and variant rules, catalogue export and photo rights, source of truth for stock across marketplaces, safety stock, and publishing ownership. |
| Checkout design | Delivery pincodes and restrictions for live plants, courier and packing approach, shipping fees and timing, tax and invoice handling, replacement and refund policy, guest checkout, and whether COD is in scope. |
| Staging and provider choice | Razorpay onboarding and capture rules, budget, expected traffic and image volumes, data location, alert owner, and backup retention and recovery targets. |
| Public launch | Brand name and domain, approved photography and policy copy, support number and hours, analytics consent, and baseline conversion and order-support measures. |
| Care and retention rollout | Care content reviewer, review sourcing and moderation, bundle stock behavior, QR packaging workflow, and reminder channel, cadence, and opt-in. |

## Sequence and exit criteria

1. Review scope and operating decisions. Audit a representative SKU export and photography set. Confirm the first surface and its content for design.
2. Shape the first shopping journey. Review the landing-page comp and mobile browse, product detail, and checkout flows with real content. Record agreed design tokens when a rendered baseline exists.
3. Once implementation is requested, validate one vertical slice in staging from a representative SKU through stock, delivery eligibility, payment, confirmation, and refund. Use it for hosting measurement and architecture decisions.
4. Expand the launch catalogue and harden accessibility, SEO, performance, analytics consent, and reconciliation. Run handoff and rollback checks before go-live.
5. Expand recommendations, reviews, bundles, QR packaging, and reminders based on operational readiness and customer usage.

## Phase 1 · Essential storefront

- [x] Capture product, design, application boundaries, and development rules.
- [x] Establish the local storefront milestone. Verified dev startup, production build, TypeScript, and lint.
- [x] Implement the Milestone 2 homepage preview, including the six editable categories, split hero, Best Sellers sample, collections, story, care, sample review, newsletter preview, and footer.
- [x] Refine the Milestone 2.1 homepage (`/`): full clickable category and collection cards leading to URL-backed demo listings (`/?browse=...#catalogue`), Best Sellers cards with demo price/MRP/discount/availability/Quick Add/detail preview (`/?plant=...#plant-details`), connected Shopping Bag and Wishlist session state, honest Newsletter validation/loading/error handling (`/api/newsletter`), central photography replacement checklist in `docs/photography-replacement-checklist.md`, and responsive verification at 1440px, 1024px, 768px, 390px, and 360px.
- [x] Build `/collections/[slug]` with category copy, product count, separated multi-select URL-driven filters (`Plant Type`, `Suitable For`, `Sunlight`, `Price`, `Availability`), sort, a keyboard-operable mobile filter drawer, and deduplicated load more with focus transfer.
- [x] Build `/products/[slug]` with a keyboard-operable gallery, variants, price, quantity, clearly labelled `(demo)` specs and `(reference)` care profile, nursery-owner confirmation disclosure, stock, pincode and delivery states, replacement policy preview, and related plants with cart and wishlist controls. Show approved reviews and bundle suggestions when data is ready. (Implemented with clearly labelled demo fixtures, preview pincode/delivery disclosure, and honest unverified-review notice; live inventory, variants, replacement policy copy, and real reviews await Phase 2 data.)
- [ ] Replace demo inventory and placeholder imagery on `/`, `/collections/[slug]`, and `/products/[slug]` with verified business catalogue, owner-approved copy (`OWNER_INPUTS.md`), and nursery photography before connecting live checkout.
- [x] Build `/learn` and `/learn/[slug]` for beginner, indoor, balcony, flowering, fruit, soil and fertilizer, plant health, and seasonal care.
- [x] Provide prototype cart, checkout, account, wishlist, about, contact, shipping, returns, privacy, and terms pages. Distinguish preview states from real transactions and use owner-approved copy for publication. (Order tracking layout included in `/account`; remaining owner/legal inputs recorded in `OWNER_INPUTS.md`.)
- [x] Inspect mobile, tablet, and desktop in a browser across current routes (`/`, `/collections/[slug]`, `/products/[slug]`, `/cart`, `/checkout`, `/wishlist`, `/account`, `/learn`, `/learn/[slug]`, `/about`, `/contact`, policy drafts, and 404 error states). Check keyboard, zoom, responsive images, loading, empty and error states, metadata, and navigation. Fix and record significant findings in [REVIEW.md](REVIEW.md). (Final 46-route regression audit completed 7 December 2026.)

## Phase 2 · Sales and customer experience

- [x] Establish **Phase 2A** Medusa 2 (`apps/backend`) + PostgreSQL (`nursery_medusa`) catalogue & inventory architecture: India (`inr`) store & region, `Nursery Main Greenhouse` stock location, custom `PlantCareProfile` module linked to `Product`, Admin UI widget + workflow hooks, and server-side Store API integration in `apps/storefront`.
- [ ] Replace seeded demo inventory/pricing/care profiles (`is_demo: true`) in Medusa Admin and placeholder photography (`docs/photography-replacement-checklist.md`) with verified nursery data (`OWNER_INPUTS.md`) and confirm marketplace stock ownership.
- [ ] Verify pincode eligibility, packing constraints, rates, and shipment tracking with Shipmozo. Confirm Blue Dart coverage and fallback handling before making courier promises.
- [ ] Validate Razorpay test-mode payments and refunds. Define order reconciliation and train support before enabling live payments.
- [ ] Implement customer accounts, wishlist persistence, order tracking, verified reviews, and WhatsApp Business support with approved contact and opt-in handling.
- [ ] Before launch, confirm policy and tax inputs, image rights, analytics consent, staging verification, backups, rollback, and monitoring ownership.

## Phase 3 · Advanced features

- [ ] Plant recommendation quiz based on light, space, and care confidence. Explain each recommendation.
- [ ] Build Your Own Bundle with component availability, clear pricing, and substitution rules.
- [ ] Plant Doctor with optional photos, bounded guidance, and escalation to nursery support.
- [ ] QR care pages with stable URLs, reviewed instructions, and optional reminders.
- [ ] Customer photo reviews with consent, moderation, and accessibility text.
