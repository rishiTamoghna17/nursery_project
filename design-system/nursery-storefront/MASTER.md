# Nursery storefront design system

[DESIGN.md](../../DESIGN.md) owns the visual direction and implementation tokens. This companion records shared pattern and verification guidance.

## Foundations

Use the semantic color names, type scale, and spacing values in [DESIGN.md](../../DESIGN.md). Earlier exploratory comps use their original palettes.

- **Type.** Newsreader display and section headings. DM Sans body, labels, and controls. Begin at 16px/1.5 for body and scale editorial headings fluidly. Preserve readable line lengths and allow titles and prices to reflow.
- **Space.** Start from 4, 8, 12, 16, 24, 32, 48, 64, and 96px. Use consistent mobile gutters and widen them as gallery layouts expand. Let content determine where layout switches.
- **Shape and depth.** Small radii on fields and buttons, near-square image frames, flat surfaces by default. Keep borders functional and reserve overlays for contexts needing separation.
- **Motion.** Use short, interruptible transitions for state changes. Honor reduced motion and keep content available throughout.

## Shared patterns

- **Actions.** Forest fill for the primary action, quiet text or outline for secondary actions. Keep visible keyboard focus and a 44px minimum mobile target.
- **Photography.** Reserve image aspect ratios, provide responsive sizes and intended crops, and defer below-the-fold media. Use representative images for design and approved SKU photography for live listings.
- **Catalogue cards.** Use a consistent image ratio and keep plant names and care attributes readable. Add price, stock, and fulfillment details when verified commerce data exists.
- **Navigation and filters.** Keep top-level routes clear and use text labels for choices. Preserve browsing state when users return from details. Support keyboard operation and ensure sticky controls clear focused elements.
- **Feedback.** Use visible form labels, clear inline validation, and readable pending, empty, and error states. Convey selected and unavailable states in text as well as color.

## Verification

Check text contrast, visible focus, reduced motion, keyboard flow, responsive photography, and reflow at small phone through desktop sizes. UI/UX Pro Max informed responsive image and interaction checks. The project’s approved type, palette direction, and editorial treatment govern visual choices.

Verify the rendered states where images, overlays, and adjacent colors affect contrast.
