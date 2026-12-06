---
name: Nursery storefront
description: Premium botanical editorial direction for the direct-to-consumer nursery.
---

# Design System: Nursery Storefront

This is the authoritative storefront design specification. Values below are the starting implementation tokens and will be verified on rendered pages.

The [design-system master](design-system/nursery-storefront/MASTER.md) links the shared implementation and verification guidance back to this specification.

## Overview

Premium Botanical Editorial / Luxury Plant E-commerce. Large botanical photographs and editorial headlines give plants a sense of scale, texture, and character. Keep the navigation spare and let the clarity of product selection and checkout carry the premium experience.

Use Praakruthi as the primary visual reference for pale sage navigation, a slim announcement, a split editorial hero, six photographed category tiles, and a spacious Best Sellers section. Use StayPlant for commerce considerations and Apple for spacing and interaction quality. Develop an original tree-inspired mark, compositions, imagery, and copy. The nursery name and wordmark remain configurable.

## Colors

| Token | Value | Role |
| --- | --- | --- |
| `action` | `#244733` | Primary buttons |
| `forest-deep` | `#183D2A` | Pressed action, dark footer, focus on light surfaces |
| `sage` | `#E7EFE2` | Navigation and selected backgrounds |
| `pale` | `#F1F5EC` | Quiet section background |
| `canvas` | `#F8F7F0` | Warm ivory page ground |
| `surface` / `on-action` | `#FFFFFF` | Raised surfaces and text on forest |
| `text` | `#202820` | Body and headings |
| `text-muted` | `#526452` | Secondary text across light surfaces |
| `text-muted-source` | `#667466` | Original secondary swatch. Restrict to verified combinations |
| `line` | `#DDE4D8` | Decorative dividers |
| `control-edge` | `#667466` | Input and interactive boundaries |
| `leaf` | `#5B8C50` | Decorative accents and tested non-text indicators |
| `danger` | `#9E342F` | Error labels on light surfaces |

White on action is 10.37:1 and muted text on sage is 5.40:1. The original secondary swatch gives only 4.19:1 on sage. Keep it off normal text on sage. Use explicit labels for status and verify contrast where text or controls appear over images.

## Typography

Use Newsreader for editorial headlines and DM Sans for body, navigation, prices, controls, and help text. In Next.js, load both through `next/font/google` as global CSS variables with swap and a readable fallback. Keep the scale responsive and allow names and variant information to reflow.

| Role | Size | Weight | Line height |
| --- | --- | --- | --- |
| Display | 44–88px fluid | 400 | 0.98–1.08 |
| Section heading | 32–56px fluid | 400 | 1.08 |
| Product and card title | 22–32px | 400 | 1.15 |
| Body and input | 16–18px | 400 | 1.5–1.65 |
| Navigation and action | 14–16px | 500–600 | 1.35 |
| Caption and supporting label | 13–14px | 400–500 | 1.4 |

## Layout

Use spacious asymmetric compositions for editorial moments and consistent grids for browsing and comparing products. On narrow screens, prioritize legible product names, prices, availability, and purchase controls. Keep important care and delivery information easy to reach. Maintain comparable information density across product cards and keep the catalogue usable with long names, sparse imagery, and sold-out variants.

Use spacing steps of 4, 8, 12, 16, 24, 32, 48, 64, and 96px. Start with a four-column mobile grid, eight tablet columns at 768px, and twelve desktop columns at 1024px. At 1440px, keep the core content inside an approximately 1320px container. Begin at 16px side gutters on mobile, 24px on tablet, and 40px on desktop. Constrain care prose to about 65ch. Stack editorial splits in reading order below tablet widths.

Use real nursery photography first, properly licensed stock for suitable editorial use second, and approved labeled placeholders for previews. Live product imagery should show the whole plant in natural light, the approximate dispatch size, a consistent 4:5 catalogue crop, and useful close-ups. Never present generated imagery as a photo of an actual SKU. Centralize image records with dimensions, alt text, crop intent, and provenance. Reserve layout space, serve responsive derivatives, and defer below-fold media.

## Elevation & Depth

Use tonal surfaces, spacing, and photography to create depth at rest. Use an opaque scrim for dialogs and minimal shadow only where separation helps. Use brief, interruptible motion for state changes. Start at 160ms for hover and 220ms for a drawer or dialog. Honor reduced motion and keep content visible throughout.

## Shapes

Begin with 4px for fields and buttons, 8px for overlays, and square or nearly square photo edges. Use borders where they clarify interaction or separation.

## Components

| Component | Usage and states |
| --- | --- |
| Announcement and header | A slim bar for verified current information. Pale sage navigation, original botanical identity, and links to Home, launch categories, and Best Sellers. Search, account, wishlist, and cart controls need accessible names and real destinations. Collapse the category navigation into a labeled mobile menu. |
| Homepage hero | Split with editorial headline and Shop Now action on the left and a substantial photo on the right. Bring education into the headline, supporting copy, or nearby guide link. Stack in reading order and retain a clear shopping action on mobile. |
| Buttons and links | One forest primary action per decision. Use outlined or text secondary actions. Provide distinguishable hover, pressed, focus, disabled, and pending states. |
| Category and product cards | Six balanced, photographed category tiles on the homepage. Product cards pair a consistent image frame with readable name, price and care facts when verified. Keep wishlist separate from the product link and show sold-out status as text. |
| Product gallery | One dominant image and labeled thumbnail buttons. Preserve aspect ratio and keyboard access. Provide a visible alternative to gestures and return focus when an enlarged view closes. |
| Badges | Use short labels only for actionable facts such as availability or a verified promotion. Status cannot rely on color alone. |
| Forms and search | Visible labels, help, inline errors, and preserved values after invalid submission. Search supports submit, clearing, loading, and meaningful no-results recovery. Keep shared filter and sort state linkable. |
| Modals and drawers | Use a tested accessible primitive, clear close control, logical initial focus, containment, Escape, and focus return. Keep long content scrollable and primary controls within reach. |
| Cart | Product, variant, quantity, and totals stay scannable. Provide removal and correction paths, announce changes, and distinguish empty, updating, error, and unavailable states. |
| Footer | Group shopping, learning, contact, and policy links. Use verified contact and policy content when supplied. Ensure keyboard access and legible contrast on forest. |

## Do's and Don'ts

- Use semantic tokens and shared primitives across storefront features. Avoid generic dashboard patterns, template styling, and border-heavy card grids.
- Keep type restrained and layouts varied. Avoid glassmorphism, decorative gradients, repeated rounded tiles, unnecessary icons, overstated badges, and unsupported marketing claims.
- Keep purchase actions usable with touch, keyboard, and screen readers. Aim for 44 × 44 CSS px mobile targets, visible focus clear of sticky bars, and labeled controls.
- Pair loading, error, unavailable, and success states with readable status text and a recovery action where appropriate. Keep checkout validation next to the relevant field and retain values on errors.
- Review small phone through desktop sizes, zoom and reflow, reduced motion, and contrast. Use [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines) and target WCAG 2.2 AA as the proposed acceptance baseline.

## Storefront implementation

The homepage uses the documented palette and type families through global Next.js font variables. At 390px the header uses a more compact wordmark to fit the five 44px controls. Below 380px, the utility controls wrap into their own row. Preview imagery is sized by its reserved aspect ratio and labeled in view until it is replaced. The replacement shots and provenance requirements are in [PHOTOGRAPHY.md](apps/storefront/PHOTOGRAPHY.md).
