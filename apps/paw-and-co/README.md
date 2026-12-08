# PAW & CO.

DevEngine landing page **#015** — `@devengine/paw-and-co`.  
Tagline: **“Everything for Their Happiest Days.”**

A playful-yet-premium contemporary pet lifestyle and everyday essentials e-commerce storefront for dogs and cats, completing the five-project DevEngine e-commerce showcase (`#011 VOLTÉ`, `#012 GLOSSÉ`, `#013 FORME LIVING`, `#014 DAILYDOSE`, `#015 PAW & CO.`).

- **Research & Art Direction:** [docs/research/paw-and-co.md](../../docs/research/paw-and-co.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Full Photography Credits:** [ASSET_CREDITS.md#paw-and-co](../../ASSET_CREDITS.md#paw-and-co)
- **Preview URL (after deployment):** `https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/paw-and-co/`

---

## Brand & Visual Identity

- **Sunlit Oat, Crisp Studio White & Dark Forest-Espresso:** Warm Oat grounds (`#FAF6EE`), Pure Studio Gallery White (`#FFFFFF`), Rich Oat Wells (`#EFE8DA`), Apricot (`#FCE2D4`), and Sky Periwinkle (`#DCE2FC`) balanced against bold Forest Espresso (`#17211C`) contrast sections & footer.
- **Vibrant Studio Accents:** Vermilion Coral (`#FF6B4A` / accessible ink `#B8381E`), Sunlit Marigold (`#F8C948`), Cobalt Periwinkle (`#6779E5` / `#3544B0`), and Pistachio Meadow (`#5F8D54` / `#2E5826`).
- **Typography:** Self-hosted `@fontsource-variable/bricolage-grotesque` for expressive display titles and `@fontsource-variable/outfit` (`tabular-nums`) for navigation, labels, pricing, and measurement tables.
- **Architectural Boutique Layout:** Two-deck studio header with integrated live pill search (desktop), arch-emblem wordmark, asymmetric 3-tile hero bento collage (`The Everyday Essentials`, `Dog Store`, `Cat Store`), arch-framed real-photo aisle cards, asymmetric species spotlight panel, dark contrast Size-Fit Studio (`Small`, `Medium`, `Large`, `One Size`), staggered lookbook mosaic, magazine journal lead spread, and high-contrast Forest-Espresso footer.
- **100% Real Photography:** Zero AI-generated art/animals and zero cartoon/vector product art. Every editorial banner, campaign frame, category arch tile, lifestyle journal article, and all **54 product items** use verified open-licensed photographs (`CC0`, `Public Domain`, `CC BY`, `CC BY-SA`) encoded locally as `480w`/`960w` editorial and `360w`/`720w` product responsive AVIF + WebP sets.

---

## Catalog & Merchandising (54 Sample SKUs across 9 Aisles)

| Aisle | Slug | Items | Highlights |
|---|---|---:|---|
| Dog Food | `dog-food` | 6 | Daily dry kibble, wet tins, puppy packs & large bags |
| Cat Food | `cat-food` | 6 | Daily cat kibble, wet pouches, kitten meals & club packs |
| Treats | `treats` | 6 | Biscuits, baked snacks, cat reward bites & freeze-dried fish |
| Toys | `toys` | 6 | Fetch balls, cotton rope tugs, feather wands & puzzle rollers |
| Accessories | `accessories` | 6 | Soft-grip leashes, collars, harnesses & walk sets |
| Grooming & Hygiene | `grooming` | 6 | Soft bristle brushes, dual combs, paw wipes & bath wraps |
| Pet Beds & Home | `beds-home` | 6 | Washable bolster beds, window nests, cat trees & blankets |
| Travel & Feeding | `travel` | 6 | Carriers, tote bags, travel bottles & labyrinth stoneware bowls |
| Cat Litter | `cat-litter` | 6 | Pine pellets, high-wall trays, wide scoops, mats & clay packs |

---

## Implemented Storefront Routes & Interactive Features

- **`#/` Home Storefront:** Split display headline (`Everything for Their Happiest Days.`) with 3-tile bento collage hero (`The Everyday Essentials Edit`, `Dog Store`, `Cat Store`), flowing ticker, 9 arch-framed real-photo aisles with live Dog/Cat toggle, asymmetric species spotlight + 2×2 studio cards, dark Forest-Espresso Size-Fit Studio (`Small`, `Medium`, `Large`, `One Size`) with centimeter measurements & Pet Profile badge, staggered lookbook mosaic + tabbed capsule shelf (`Playful Days`, `Cozy Beds & Home`, `Daily Walk Kits`, `Fresh New Arrivals`), tangerine Pet Finder preview dock, featured journal spread + 4 home-moment cards, split FAQ + newsletter, and dark `#17211C` footer.
- **`#/dogs` & `#/cats`:** Dedicated dog and cat storefronts filtering food, toys, walking accessories, grooming, beds, and travel essentials by species.
- **`#/shop`, `#/category/:slug`, `#/search`:** Full 54-item catalog with mobile Filter Drawer modal + desktop Filter Sidebar (`Pet`, `Aisle`, `Size`, `Life Stage`, `Collection`, `Price ceiling`, `Availability`) and sorting (`Featured`, `Price Low–High`, `Price High–Low`, `Top Rated`), plus one-click Pet Profile auto-filter.
- **`#/product/:slug`:** Product Detail Page with real multi-photo switcher & zoom lightbox, live pack-weight / size / color selector, measurement dimensions, care & storage overview, honest merchandising disclosures, related products, and category Q&A.
- **`#/collections/:slug`:** 7 curated collections (`good-dog-edit`, `happy-cat-edit`, `playful-days`, `cozy-home`, `daily-walk`, `little-care`, `essentials-edit`).
- **`#/pet-profile`:** Local multi-pet switcher stored in `localStorage` (`pawco:pets` — name, Dog/Cat, size band, general life stage, favorite category; zero medical data).
- **`#/pet-finder`:** 5-step rule-based product recommender filtering catalog metadata (`pet`, `age`, `size`, `category`, `budget`).
- **`#/size-guide`:** Neck circumference, widest chest ribcage, bed outer floor footprint, and soft carrier measurement instructions with schematic measurement lines.
- **`#/wishlist`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/journal`, `#/about`:** Complete bag management with `Add` → `− Qty +` stepper, variant switching inside cart & quick-view, Save for Later, Dhaka delivery zone estimator (`Dhanmondi`, `Banani`, `Gulshan`, `Mohammadpur`, `Mirpur`, `Uttara` + unsupported zone notice), promo codes `PAW10` & `HAPPY5`, visual payment method options (`bKash`, `Nagad`, `Card`, `Cash on Delivery`), and `PAW-DEMO-...` order summary.

---

## Commands

```bash
pnpm --filter @devengine/paw-and-co dev          # local Vite dev server
pnpm --filter @devengine/paw-and-co build        # production bundle (base "/")
pnpm --filter @devengine/paw-and-co lint         # ESLint check
pnpm --filter @devengine/paw-and-co typecheck    # TypeScript check (tsconfig.app + tsconfig.node)
pnpm --filter @devengine/paw-and-co build:images # rebuild AVIF/WebP sets from scripts/masters/
pnpm check && pnpm build:pages                   # repo-wide CI checks + Pages assembly in dist-site/
```

---

## Demo Scope & Licensing

- **Non-Transactional Simulation:** All brand copy, fictional products, sample BDT (`৳`) pricing, inventory counts, ratings, Dhaka courier zones, Pet Profile data, promo codes (`PAW10`, `HAPPY5`), and checkout confirmations (`PAW-DEMO-...`) are purely frontend demonstrations. No real payments, accounts, veterinary consultations, nutritional therapeutic claims, or external courier bookings take place.
- **DevEngine Footer Notice:** Displays the standard DevEngine marketplace licence footer and `© 2026 DevEngine. All Rights Reserved.` with links to `devenginehq.com/landing-page-designs` and `devenginehq.com/home#contact`.
- **Image Attributions:** Every open-licensed photograph in `apps/paw-and-co/scripts/masters/{editorial,products}/` is credited by creator, source URL, and license in [ASSET_CREDITS.md#paw-and-co](../../ASSET_CREDITS.md#paw-and-co).
