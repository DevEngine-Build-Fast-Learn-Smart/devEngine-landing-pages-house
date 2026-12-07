# DAILYDOSE

DevEngine Design #014 — **"Good Things, Every Day."**

Modern neighbourhood grocery, fresh produce, pantry and everyday essentials e-commerce experience built independently inside the DevEngine Landing Page Collection.

- **Research & UX notes:** [docs/research/dailydose.md](../../docs/research/dailydose.md)
- **App metadata:** [design.config.json](./design.config.json)
- **GitHub Pages route:** `/dev-engine-landing-pages/dailydose/`

## Key Capabilities

- **51 Centralized Grocery Products across 8 Aisles:** Fruits, Vegetables, Dairy & Eggs, Bakery, Meat & Seafood, Pantry & Grains, Snacks & Beverages, and Household & Care, priced in BDT (`৳`) with standardized pack/weight variants and normalized unit rates (e.g., `৳120 / kg`).
- **Inline Card Pack-Size Switching & Morphing Quantity Steppers:** Every product card switches pack weights live and converts `Add` → `− 1 +` synced directly with the basket.
- **Area-Aware Shopping & Delivery Slots:** Manual Dhaka sample zone picker (`Dhanmondi`, `Banani`, `Gulshan`, `Mohammadpur`, `Mirpur`, `Uttara`, plus an Unsupported check) and future-relative delivery window selection (`Morning`, `Afternoon`, `Evening`, `Late Evening`) persisting into Checkout.
- **Global & Per-Item Substitutions:** Order-wide default substitution rule (*Best match*, *Ask before replacing*, *Do not replace*) plus per-item overrides and interactive catalog substitute swaps inside the Basket drawer.
- **Weekly Shop, Personal Shopping List & Shoppable Recipes:** Six customizable starter baskets (`/weekly-shop`), browser-persisted checklist with templates (`/shopping-list`), 8 recipes (`/recipes/:slug`) with dynamic serving scaling (`1–12` serves) and 1-click matched ingredient additions, promo codes (`DAILY10`, `FRESH5`), and non-transactional Bangladesh demo checkout (`/checkout` → `DD-DEMO-...`).

## Commands

```bash
pnpm --filter @devengine/dailydose dev          # local dev server
pnpm --filter @devengine/dailydose lint         # eslint
pnpm --filter @devengine/dailydose typecheck    # tsc
pnpm --filter @devengine/dailydose build        # production Vite build
pnpm --filter @devengine/dailydose build:images # rebuild AVIF/WebP sets
pnpm check && pnpm build:pages                  # full monorepo check & Pages build
```

## Assets & Limitations

- All 6 editorial food & kitchen masters (`public/images/editorial/`) are original unbranded DevEngine concept assets.
- All 51 product item photographs (`public/images/products/`) are verified real photographs licensed under CC0, Public Domain, CC BY, or CC BY-SA via Wikimedia Commons & Openverse, encoded locally into responsive AVIF + WebP sets; see root [ASSET_CREDITS.md](../../ASSET_CREDITS.md) for item-by-item creator attribution and source links.
- All prices, availability tags, recipes, delivery zones, slots, ratings and payment choices (*bKash*, *Nagad*, *Card*, *Cash on Delivery*) are frontend demonstrations with zero external APIs or real payments.
