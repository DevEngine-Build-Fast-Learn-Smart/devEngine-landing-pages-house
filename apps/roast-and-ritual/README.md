# ROAST & RITUAL

DevEngine landing page **#017**: `@devengine/roast-and-ritual`.
Tagline: **"Make Every Sip Matter."**

ROAST & RITUAL is a compact, one-page specialty coffee storefront concept. It sells coffee beans, ground and instant coffee, and brewing essentials, with real shopping interactions on a single page.

- **Research and art direction:** [docs/research/roast-and-ritual.md](../../docs/research/roast-and-ritual.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Photography credits:** [ASSET_CREDITS.md#roast-and-ritual](../../ASSET_CREDITS.md#roast-and-ritual)
- **Preview URL (after deployment):** `https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/roast-and-ritual/`

## Visual system

- **Palette:**
  - Espresso `#241812`, Roasted Brown `#39271E` and Dark Surface `#19120F`.
  - Warm Cream `#F7F1E8`, Oat `#EDE3D5` and White `#FFFDF9`.
  - Accents: gold `#D4AB78` on dark grounds; copper ink `#8A5330` for copper text on cream (5.5:1).
- **Type:**
  - DM Serif Display, set in uppercase for display headings.
  - Manrope Variable for UI and body text.
  - IBM Plex Mono for labels, roast levels and BDT prices.
- **Mark:** an original coffee bean inside a steam ring.

## One page, six sections

1. **Hero** (`#top`): "MAKE EVERY SIP MATTER." with "Explore the coffee" and "Find your ritual".
2. **Shop by Collection** (`#collections`): three photo tiles with product counts. Each tile filters the grid.
3. **Shop** (`#shop`): "FIND YOUR DAILY RITUAL."
   - Shows 8 of 15 products, with a "Show 7 more" button.
   - Chips: All / Beans / Ground & Instant / Brewing, with a live result count.
4. **Brew Your Way** (`#brewing`): four keyboard-accessible tabs (Espresso, Pour Over, French Press, Cold Brew).
   - Each tab gives roast, grind and ratio guidance and suggests products.
   - The explore action filters the grid by brew method.
5. **Story** (`#story`): "GOOD COFFEE IS A FEELING." with three principles.
6. **Newsletter and footer:** "STAY A LITTLE LONGER." (simulated), FAQ, the DevEngine licence notice and the © line.

## Shopping interactions

- **Product cards:** photo, collection and format, a 4-step roast meter with a text label, up to two notes, the price for the default option, quick view, wishlist and add to bag.
- **Quick view:**
  - Gallery with thumbnails.
  - Pack-size radios; the price updates as you change them.
  - Grind radios, only where grinding applies.
  - Suggested brew, quantity, add to bag and wishlist.
- **Search, wishlist and bag:**
  - Live search, with clear and no-results states.
  - Wishlist drawer, saved locally.
  - Bag drawer: lines keyed by product + pack + grind, quantity steppers, line totals, subtotal and a confirm step before clearing.
- **Checkout:**
  - Bangladesh demo checkout with validation and duplicate-submit protection.
  - Payment methods (bKash, Nagad, Card, Cash on Delivery) are demo selections only. There are no card, OTP or PIN fields.
  - Shows an `RR-DEMO-…` reference and states that no real order, payment or delivery was created.

## Commands

```bash
pnpm --filter @devengine/roast-and-ritual dev
pnpm --filter @devengine/roast-and-ritual build
pnpm --filter @devengine/roast-and-ritual lint
pnpm --filter @devengine/roast-and-ritual typecheck
pnpm --filter @devengine/roast-and-ritual build:images   # re-download + encode photos (needs curl, sips, cwebp, avifenc)
```

## Demo scope

- **Fictional content:** all products, tasting notes, prices, availability labels and orders are fictional.
- **No claims:** the page makes no origin, certification, freshness, roast-date, review, partnership or subscription claims.
- **Photography:** the photos are generic Unsplash coffee photography and do not show ROAST & RITUAL packaging. See the commercial-distribution caveat in `ASSET_CREDITS.md` before selling this design.
