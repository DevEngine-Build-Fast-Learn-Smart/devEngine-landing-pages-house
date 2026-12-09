# STRIDE

DevEngine landing page **#016** — `@devengine/stride`.  
Tagline: **“Every Step Makes a Statement.”**

A compact, single-page sneaker and athletic footwear storefront concept for DevEngine's compact e-commerce series — demonstrating how an independent footwear brand can deliver a crisp editorial store using one curated page plus modal and slide-over overlays.

- **Research & Art Direction:** [docs/research/stride.md](../../docs/research/stride.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Photography Attributions:** [ASSET_CREDITS.md#stride](../../ASSET_CREDITS.md#stride)
- **Preview URL (after deployment):** `https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/stride/`

---

## Brand Identity & Visual System

- **Palette:** `#111111` STRIDE Black, `#171717` Deep Charcoal, `#242424` Graphite, `#FFFFFF` Pure White, `#F6F5F1` Soft Off-White, `#F0EDE5` Pale Cream, and `#DAD4C8` Muted Sand, accented sparingly with `#FF5A24` Electric Orange (`#C2360C` AA ink on light grounds).
- **Typography:** Self-hosted `@fontsource-variable/sora` for athletic headlines, `@fontsource-variable/inter` for UI & body, and `@fontsource/ibm-plex-mono` for SKU tags, UK/EU sizes, and BDT (`৳`) figures.
- **Wordmark:** Bold `STRIDE` logotype paired with a diagonal dual-bar stride mark (zero generic sneaker clipart or AI visuals).

---

## Compact One-Page Structure (6 Main Sections + Header & Footer)

1. **Sticky Navigation Bar:** Brand jump link, section filters (`Shop`, `Lifestyle`, `Running`, `Training`, `New Drops`), Search modal trigger, Wishlist drawer badge, and Shopping Bag drawer counter + mobile quick-drawer menu.
2. **Hero Campaign (`#hero`):** `#111111` asymmetric editorial split (`NEW COLLECTION / 2026`, `"EVERY STEP MAKES A STATEMENT."`) featuring real sneaker campaign photography (`ed-hero` + `ed-street-worn`) and quick UK sizing link.
3. **Shop by Collection (`#collections`):** `Lifestyle` (4), `Running` (3), `Training` (2), and `Court` (3) cards with live counts filtering `#featured-grid`.
4. **Featured Sneakers (`#featured-grid`):** `"THE NEXT PAIR."` showing `8` sample items initially across a 4-column desktop grid with inline `All (12)` / `Lifestyle` / `Running` / `Training` / `Court` + `New Drops Only` filters and a `"Show All 12 Pairs"` toggle.
5. **Editorial Campaign (`#editorial`):** `"BUILT FOR THE EVERYDAY."` featuring worn street sneaker photography (`ed-everyday`) paired with panel-stitch macro detail (`ed-detail-macro`).
6. **Why STRIDE (`#why-stride`) & Newsletter Footer (`#newsletter`):** Four shopping principles paired with `"STAY IN STEP."`, compact quick links, toggleable FAQ, copyright, and DevEngine `<LicenceNotice />`.

---

## Product Catalog, Sizing & Overlays

- **12 Fictional Models (`src/data/catalog.ts`):**
  - *Lifestyle:* `STRIDE STREET 01` (`৳8,900`), `STRIDE DAILY` (`৳5,800`), `STRIDE RETRO` (`৳6,400`), `STRIDE FORM` (`৳9,400`).
  - *Running:* `STRIDE PACE` (`৳11,200`), `STRIDE VELOCITY` (`৳10,500`), `STRIDE AERO` (`৳11,800`).
  - *Training:* `STRIDE FLEX` (`৳8,200`), `STRIDE TRAIN` (`৳9,900`).
  - *Court:* `STRIDE COURT 01` (`৳8,600`), `STRIDE COURT PRO` (`৳12,400`), `STRIDE MOTION` (`৳9,200`).
- **Quick View Modal (`QuickViewModal.tsx`):** Two-column overlay featuring multi-angle real photo switcher, click zoom, interactive colorway buttons, exposed **UK 6 – UK 11** size buttons with visibly disabled unavailable sizes, required size check before adding to bag, quantity stepper, and related picks.
- **Size Guide Modal (`SizeGuideModal.tsx`):** Illustrative UK → EU → foot length (`25.0 cm – 29.2 cm`) conversion chart + 3-step self-measurement guide with fit variability notes.
- **Search Overlay, Wishlist Drawer, Bag Drawer & Bangladesh Checkout Modal:** Full instant filtering, local saved wishlist (`stride:wishlist:v1`), deduplicated `(productId + color + UK size)` cart (`stride:bag:v1`), promo codes (`STRIDE10`, `STEP5`), and Bangladesh demo checkout (`bKash`, `Nagad`, `Card`, `Cash on Delivery` with zero sensitive credentials collected → `STR-DEMO-...` receipt).

---

## Commands

```bash
pnpm --filter @devengine/stride dev          # local Vite dev server
pnpm --filter @devengine/stride build        # production build (base "/")
pnpm --filter @devengine/stride lint         # ESLint check
pnpm --filter @devengine/stride typecheck    # TypeScript check
pnpm --filter @devengine/stride build:images # rebuild AVIF/WebP sets from scripts/masters/
pnpm check && pnpm build:pages               # verify all apps + Pages bundle in dist-site/
```

---

## Demo Scope & Asset Licensing

- All 20 photography masters (`4` editorial scenes + `16` unique product & gallery angles) are open-licensed Wikimedia Commons & Openverse photographs (`CC0`, `CC BY 2.0`, `CC BY-SA 3.0`, `CC BY 4.0`, `CC BY-SA 4.0`) visually verified via contact sheets and locally encoded to high-sharpness Retina AVIF + WebP sets (`720w`/`1440w` editorial + `og-image.jpg`; `480w`/`960w` products). See [ASSET_CREDITS.md#stride](../../ASSET_CREDITS.md#stride).
- All sneaker names, stock indicators, sample BDT prices, and simulated orders are frontend demonstration content only.
