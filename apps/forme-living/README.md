# FORME LIVING

DevEngine Design #013 — **"Make Space for Better Living."**

Contemporary architectural furniture, lighting, storage, and home-decor e-commerce experience built independently for the DevEngine Landing Page Collection.

- **Research & UX notes:** [docs/research/forme-living.md](../../docs/research/forme-living.md)
- **App metadata:** [design.config.json](./design.config.json)
- **GitHub Pages route:** `/dev-engine-landing-pages/forme-living/`

## Key Capabilities

- **31-Piece Architectural Catalog:** 6 furniture & interior categories (`sofas-seating`, `tables`, `bedroom`, `lighting`, `storage`, `decor`), BDT (`৳`) sample pricing, responsive studio SVG elevations (`FurnitureArt.tsx`) that repaint dynamically on finish swatch change.
- **Orthographic Dimension Diagrams & Room-Fit Checking:** Assembled measurements (`cm`) displayed separately from packaged shipping cartons, paired with a PDP **Room Fit Checker** (`RoomFitChecker.tsx`) testing walkway margins and 90° rotation.
- **Interactive 2D Room Planner (`/room-planner`):** Drag furniture silhouettes inside custom width/depth floor boundaries, adjust 10 cm increments, rotate 90°, receive live overlap and boundary warnings, and add rooms to bag.
- **Discovery & Comparison:** Room environments (`/rooms`), curated collections (`/collections`), interior aesthetics (`/styles`), interactive material library (`/materials`), editorial lookbook (`/lookbook`), design journal (`/journal`), and up-to-3 side-by-side comparison (`/compare`) with a `Show differences only` toggle.
- **Storefront State (`ShopProvider`):** Persistent browser bag with inline finish/config updates, promo codes (`FORME10`, `HOME5`), Bangladesh delivery tier toggles, saved wishlist, and non-transactional simulated checkout (`checkout` -> `order-confirmation`).

## Commands

```bash
pnpm --filter @devengine/forme-living dev        # local dev server at /
pnpm --filter @devengine/forme-living lint       # eslint check
pnpm --filter @devengine/forme-living typecheck  # tsc -p tsconfig.app.json && tsconfig.node.json
pnpm --filter @devengine/forme-living build      # Vite build (base "/")
pnpm --filter @devengine/forme-living build:images # rebuild AVIF/WebP sets from scripts/masters/
pnpm check && pnpm build:pages                   # monorepo full verification
```

## Assets & Credits

- 6 original architectural interior photography masters (`scripts/masters/`) encoded into responsive AVIF + WebP sets (`public/images/interiors/`).
- Fonts: Cormorant Garamond Variable, DM Sans Variable, and IBM Plex Mono bundled locally via Fontsource (SIL OFL 1.1).
- 25 original architectural SVG furniture silhouettes (`FurnitureArt.tsx`), orthographic schematic (`DimensionDiagram.tsx`), icons, and favicon.
- All pricing (`৳`), availability, weights, assembly guidance, delivery tiers, and checkout confirmations are illustrative frontend demonstrations.
