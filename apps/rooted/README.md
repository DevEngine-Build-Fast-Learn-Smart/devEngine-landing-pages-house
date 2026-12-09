# ROOTED — Bring Life Into Every Space.

Design **#019** in the DevEngine landing-page collection. ROOTED is a fictional, compact one-page store for indoor plants, planters and plant-care essentials. All products, sizes, prices and availability are sample content.

- **Live:** `https://<owner>.github.io/<repo>/rooted/`, built by the central Pages workflow.
- **Research:** [docs/research/rooted.md](../../docs/research/rooted.md)

## Structure

The page has six principal sections. Every other interaction happens in overlays.

| # | Section | Notes |
|---|---|---|
| 1 | Hero | "BRING LIFE INTO EVERY SPACE." |
| 2 | Shop by collection | Four tiles; each filters the shop instantly |
| 3 | Featured botanical collection | "FIND YOUR LITTLE GREEN CORNER."; 8 cards, then load more; 5 filter tabs |
| 4 | Plants in beautiful spaces | Living Spaces / Workspaces / Quiet Corners, each tied to a light level |
| 5 | Plant finder | Five steps, plus four RHS-sourced care primers |
| 6 | Newsletter + footer | FAQ and DevEngine licence notice |

The overlays are:
- Quick view
- Search
- Wishlist
- Bag
- Checkout
- Mobile menu

## Brand

| Element | Choice |
|---|---|
| Palette | Forest `#234735` / Deep `#173A2B` on Ivory `#F8F6EF` and Cream `#F1EDE2`. Sage, Leaf and Olive accents. Terracotta is used sparingly. |
| Display type | Cormorant Garamond (Fontsource variable) |
| Interface type | Manrope |
| Body type | DM Sans |
| Wordmark | "ROOTED" with an italic "OO" on a soil line, plus a seed-and-roots symbol (`components/Icon.tsx`) |
| Shapes | Arched media, a soil-line rule, rounded pills |

## Catalogue and data model

All data lives in `src/data/catalog.ts`. There are 16 products:

| Category | Count | Products |
|---|---|---|
| Indoor Plants | 6 | Monstera, snake plant, ZZ, golden pothos, peace lily, spider plant |
| Small Plants & Succulents | 4 | Aloe, jade, echeveria, haworthia |
| Planters | 3 | TERRA, STONEFORM, ROOT POT |
| Care | 3 | POUR, GREEN KIT, SOILFORM |

Each product has:

- **`sizes[]`** — a label and price, plus `plantHeight` (measured from the soil line, excluding the pot) and `potSize`.
- **`pots`** — nursery and ceramic add-on prices; the ceramic price is set per size.
- **`finishes`** — finish options.
- **`care`** — light, water, humidity, difficulty, placement, notes and sources.
- **`pet`** — one of: ASPCA toxic, ASPCA non-toxic, or unverified.
- **`details`**, **`spaces`**, **`tags`** and **`related`**.

Pure helpers in the same file handle pricing, labels and defaults: `priceOf`, `describe`, `normalise` and `defaultConfig`.

- **Pot configuration:** plant only, nursery pot, or ceramic pot. A finish appears only with a ceramic pot. The price updates live, and the full configuration is kept in the bag line key.
- **Care data:** filled only from cited RHS pages. Anything unconfirmed shows **"Not verified"** or **"Not rated"**.
- **Pet safety:** shown only when the exact plant is listed in the ASPCA database. Otherwise the page shows the required unverified text. This is not veterinary advice.

## Plant finder

The logic is in `src/lib/finder.ts`. It is deterministic and does not use AI.

1. **Hard rules:**
   - The plant's sourced light data must include the chosen light.
   - Its confirmed care rating must not exceed the shopper's comfort level.
   - A size with a nursery pot must fit the budget.
2. **Soft score:**
   - +2 if the preferred size is available.
   - +2 if the plant has a confirmed care rating.
   - +1 if the room is listed in its placement notes.
3. **Result:** the top 3 matches, each showing its reasons and cautions.

Plants with unverified light data are never matched, and the results panel lists them.

## Store features

- **Search** covers name, botanical name, type, category and tags.
- **Wishlist and bag** are saved to `localStorage` (`rooted:*`). Stored lines are validated against the catalogue.
- **Bag lines** can be edited, which reopens the quick view to change size, pot or finish.
- **Checkout** is a demonstration only:
  - BD phone validation and a ৳120 flat delivery fee.
  - Payment choice of bKash, Nagad, Card or Cash on Delivery, as a label only. No card, CVV, PIN or OTP fields exist.
  - Duplicate submits are prevented, and the order gets an `RT-DEMO-…` reference.

## Motion

Motion is CSS only, with no animation library. It follows the conventions in `memory.md`: below-the-fold reveals are armed only by script, there is an LCP-safe veil over the hero photo, and scroll-driven effects are progressive enhancement. `prefers-reduced-motion` turns all of it off. See research §4.

## Photography

There are 34 real Unsplash photos, all listed in `scripts/build-images.sh` and recorded in `ASSET_CREDITS.md`. They show the species or product style, not the individual item.

To regenerate the images, run:

```bash
bash apps/rooted/scripts/build-images.sh
```

This needs `cwebp` and `avifenc`.

## Develop

```bash
pnpm --filter @devengine/rooted dev
pnpm --filter @devengine/rooted lint
pnpm --filter @devengine/rooted typecheck
GITHUB_PAGES=true GITHUB_REPOSITORY=<owner>/<repo> pnpm --filter @devengine/rooted build
```

To preview the Pages build, run `vite preview` with the same environment variables. Otherwise assets 404 under the base path.

## Limitations

- Prices, sizes, pot dimensions and materials are sample data.
- Six species have unverified light data and four have no care rating; details are in the research document.
- The Unsplash licence line still needs confirming for 33 photos (they were rate-limited during the check).
- No Lighthouse measurement has been taken.
