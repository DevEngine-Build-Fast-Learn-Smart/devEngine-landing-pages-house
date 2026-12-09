# NOTEFORM

DevEngine landing page **#018**: `@devengine/noteform`.
Tagline: **"Ideas Begin Here."**

NOTEFORM is a compact, one-page premium stationery storefront concept. It sells notebooks, planners, writing tools and desk essentials, with real shopping interactions on a single page.

- **Research and art direction:** [docs/research/noteform.md](../../docs/research/noteform.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Photography credits:** [ASSET_CREDITS.md#noteform](../../ASSET_CREDITS.md#noteform)
- **Preview URL (after deployment):** `https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/noteform/`

## Visual system

- **Idea:** ruled paper. Faint rules and a coral margin line behind the hero, folder-tab filters, ruled set lists, tape and pinned "Fig." photo cards.
- **Palette:**
  - Paper White `#FCFBF8`, Warm Paper `#F4F0E8`, Light Surface `#F6F3ED` and Card `#FFFFFF`.
  - Ink Black `#26272C` and Soft Graphite `#4D4F56`. Muted text is darkened to `#66655F` for AA on paper; `#77766F` is used only for large or decorative text.
  - Pastel sheets: Lavender `#CFC4E8`, Soft Violet `#E9E2F3`, Butter `#F2DE94`, Peach `#F0C6AE` and Sage `#C6D0BA`. They colour-code the four collections.
  - Coral `#E79583` is decorative only (rules, underlines). Coral text uses `#A4473A`.
- **Type:**
  - Fraunces Variable for display headings, with italic accents.
  - DM Sans Variable for UI and body text.
  - IBM Plex Mono for labels, figures and BDT prices.
- **Mark:** an original folded-corner sheet with one ruled line, and a `NOTEform` wordmark.

## One page, six sections

1. **Hero** (`#top`): "Ideas begin here." with "Explore the collection" and "Find your form". A ruled paper sheet peels away from the hero photo on load. The photo itself is never hidden, so LCP is not delayed.
2. **Shop by Collection** (`#collections`): four folder-tabbed tiles with item counts. Each tile filters the grid.
3. **Featured** (`#shop`): "Make room for ideas." / "Small tools. Beautiful possibilities."
   - Shows 8 of 14 products, with a "Show 6 more" button.
   - Folder tabs: All / Notebooks / Planners / Writing Tools / Desk Essentials, with a live count.
4. **Workspace** (`#workspace`): "Make space for what matters." with "Explore desk essentials", which filters the grid.
5. **Sets and principles** (`#sets`, `#about`): THE WRITER'S SET, THE CREATIVE DESK SET and THE WEEKLY PLANNING SET, each with its items, a combined sample price, View set and Add set to bag. Then Thoughtful Design / Everyday Creativity / Room for Ideas.
6. **Newsletter and footer:** "Let ideas find you." (simulated), shop and visit links, FAQ including a contact concept, the DevEngine licence notice and the © line.

The header links (Shop, Notebooks, Planners, Writing Tools, Desk Essentials) filter the grid and scroll to it. There are no routes.

## Shopping interactions

- **Product cards:** two photos (the second appears on hover), badge, wishlist, quick view, add with the default configuration, "from" price, colour dots with a text count, and an "Adds: A5 · Lined · Lavender cover" line.
- **Quick view:**
  - Gallery with previous/next, thumbnails, swipe, click or Enter to zoom, and arrow keys.
  - Options from the product data: format (A6/A5/A4/Pocket, priced), planner layout, ruling, cover colour and pen ink. The price updates live.
  - A live CSS **page preview** for Lined / Dot Grid / Grid / Blank.
  - **Personalisation preview** on customisable items: up to 14 characters from an allowed set, with a counter, an error state and reset. It is labelled as a preview and kept on the bag line.
  - Quantity, add or update, wishlist, View bag and Continue shopping.
- **Search, wishlist and bag:**
  - Live search over names, types, collections, tags, rulings and colours, with suggestions, clear and a no-results state.
  - Wishlist drawer, saved locally, with "Move to bag".
  - Bag drawer: lines keyed by product + every option + cover text, so identical configurations merge. Quantity steppers, Edit (reopens the quick view on that line), Remove, subtotal and a confirm step before clearing.
- **Checkout:**
  - Bangladesh demo checkout with validation (including the BD mobile format) and duplicate-submit protection.
  - Payment methods (bKash, Nagad, Card, Cash on Delivery) are demo selections only. There are no card number, CVV, OTP or PIN fields.
  - Shows an `NF-DEMO-…` reference and states that no real order, payment or delivery was created.

## Commands

```bash
pnpm --filter @devengine/noteform dev
pnpm --filter @devengine/noteform build
pnpm --filter @devengine/noteform lint
pnpm --filter @devengine/noteform typecheck
pnpm --filter @devengine/noteform build:images   # re-download + encode photos (needs curl, sips, cwebp, avifenc)
```

## Demo scope

- **Fictional content:** all products, specifications, prices, set prices and orders are fictional. Paper specifications are labelled as samples.
- **No claims:** no archival, acid-free, recycled, sustainability, origin, review or partnership claims.
- **Photography:** generic Unsplash stationery photography that represents each item rather than showing it. Cover colours and personalisation are drawn in CSS. See the commercial-distribution caveat in `ASSET_CREDITS.md` before selling this design.
