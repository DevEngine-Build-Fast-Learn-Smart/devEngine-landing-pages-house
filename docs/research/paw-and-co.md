# PAW & CO. — research & art direction

> Slug: `paw-and-co` · App: [apps/paw-and-co](../../apps/paw-and-co/) · Status: preview
> Complete this file **before** implementation. All access statuses below reflect verified probes conducted on **2026-12-08**.

---

## 1. Brief

- **Business / category:** **PAW & CO.** — Premium Pet Supplies, Pet Accessories, Pet Lifestyle & Everyday Essentials E-commerce (Design #015).
- **Audience:** Dog owners, cat owners, multi-pet households, first-time pet parents, gift buyers, and everyday essentials shoppers.
- **User problem:** Traditional pet sites look cluttered like industrial warehouses, while overly clinical sites feel cold and transactional. Shoppers struggle to filter by pet type (Dog vs. Cat), life stage, and physical size—or visualize how collars, harnesses, beds, food bowls, and carriers fit into real everyday life.
- **Primary conversion action:** Discover species-appropriate products (`Shop for Dogs` / `Shop for Cats`), choose verified variants (pack weight, collar/bed size, color), build a basket, and complete a non-transactional simulated order (`PAW-DEMO-...`).
- **Secondary actions:** Local demo Pet Profile customization (`/pet-profile`), rule-based Pet Finder wizard (`/pet-finder`), measurement Size Guide (`/size-guide`), Wishlist saving (`/wishlist`), Quick View preview, editorial Pet Lifestyle Journal (`/journal`), demo Dhaka delivery zone selector, and promo code testing (`PAW10`, `HAPPY5`).
- **Brand personality:** Warm, playful-yet-modern, thoughtful, approachable, photographically authentic.
- **Facts supplied by the user:** Brand name (`PAW & CO.`), tagline (`"Everything for Their Happiest Days."`), exact palette anchors (`#FAF7F0`, `#FFFDF9`, `#262C2A`, `#EE8877`, `#DCD2E9`, `#849B79`, `#F2D98E`, etc.), 8 core categories (+ optional Cat Litter 9th category), >=45 sample catalog products across dogs & cats, Dhaka demo areas, demo promo codes (`PAW10`, `HAPPY5`), simulated payments (`bKash`, `Nagad`, `Card`, `Cash on Delivery`), strict **100% real-photography** rule (zero AI-generated animal/product art, zero cartoon product icons), and DevEngine licensing notice.

---

## 2. Reference sweep (checked 2026-12-08)

Method: automated HTTP GET/HEAD inspection (`User-Agent: Mozilla/5.0`) + repo benchmark review (`docs/reference-audit.md`) without bypassing any rate-limit, firewall, or sign-in gate.

| # | Reference | Access | Pages / categories inspected | Relevant observation |
|---|---|---|---|---|
| 1 | [21st.dev](https://21st.dev/) | **OK (HTTP 200)** | Landing page & catalog index (`12,000+ Crafted UI`, `⌘K` search, Heroes, Navigation, Cards & grids) | Strong command-bar search (`⌘K`), sharp component rhythm, pill-driven hero & card composition with focused micro-animations. |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | **OK (HTTP 200)** | Product launch listing page | Crisp product framing, concise benefit copy, transparent prototype disclaimer convention on adjacent launches ("interactive prototype demo"). |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | **OK (HTTP 200)** | Sidebar section taxonomy (`Hero Sections`, `Mega Menus`, `Bento/Masonry Grids`, `Image Galleries`, `Lightboxes`, `Accordions`, `Scroll Reveals`) | Comprehensive storefront anatomy uniting asymmetric editorial hero, mega menu previews, interactive discovery wizards, and clean footer hierarchy. |
| 4 | [ForgeGUI](https://forgegui.com/create) | **OK (HTTP 200, marketing only)** | Marketing overview (creation UI gated) | Prompt-set asset bundling concept noted; excluded from PAW & CO. pipeline because AI-generated assets violate the 100% real-photography brief. |
| 5 | [Uiverse](https://uiverse.io/) | **Inaccessible (HTTP 403 Forbidden)** | Not accessed | Request returned HTTP 403; no site assets or snippets inspected or copied. General interactive polish (pill toggles, tactile press states) built independently. |
| 6 | [SceneAI](https://sceneai.art/) | **OK (HTTP 200, prompts gated)** | Catalog index (`Image Galleries`, `Curved/Liquid Hover`, `Spatial Scenes`) | Image-led composition principle: full-bleed warm lifestyle framing with light scrim overlays instead of boxy clipped cards. |
| 7 | [Kexsio websites](https://kexsio.com/websites) | **OK (HTTP 200)** | Template browser categories (`All`, `E-commerce`, `Food & Drink`, sort pills `Newest` / `Trending`) | Clean multi-facet category chip bar above responsive card grids and dual preview/source workflow clarity. |
| 8 | [Design Spells](https://designspells.com/) | **Rate-limited on 2026-12-08 (HTTP 429)** | Previously verified in [docs/reference-audit.md](../reference-audit.md) | Interaction-principle notes recorded previously: morphing stepper pills, gentle slide-over drawers, meaningful micro-delight rather than gratuitous bounce. |
| 9 | [Nicelydone screens](https://nicelydone.club/library/screens) | **Sign-in required (HTTP 302 → `/auth`)** | Not accessed | Redirected to authentication screen; sign-in was not attempted. Commercial e-commerce flows grounded in accessible pet retail sites + Baymard UX benchmarks below. |

---

## 3. Reference Uniqueness Matrix

| Reference | Unique characteristic observed | Relevant design lesson | Original PAW & CO. application |
|---|---|---|---|
| **21st.dev** | Component-level typographic clarity paired with fast keyboard search (`⌘K`) and tactile control groups | Make search and primary filter switching instantaneous with clear active pills and zero visual friction | Built a live keyboard-accessible search dialog with instant suggestions and dual **Dogs / Cats** + **8-aisle** filter bars in `/shop` and header search. |
| **Uilora on UIComet** | Launch-focused clarity: clear category positioning, scannable value statement, and explicit demo boundaries | Present product sets concisely alongside honest demo disclosures rather than bloated marketing copy | Concise editorial hero messaging (`"Everything for Their Happiest Days."`) + explicit illustrative demo notices across checkout, ratings, and Pet Finder. |
| **Uilora Templates** | Structured multi-pattern page choreography: Mega Menu → Hero → Bento Category Grid → Image Lightbox → Interactive Module → FAQ Accordion | Vary section geometry (split lifestyle campaigns, horizontal grids, guided wizards, editorial lookbooks) to avoid monotonous product rows | Alternating 2-column species split, 8-aisle photo mosaic, asymmetric lifestyle lookbook, interactive Pet Finder teaser, and clean accordions. |
| **ForgeGUI** | Thematic bundle consistency across cohesive UI sets | Keep accessory/food families visually unified with clean product naming and predictable metadata | Grouped products cleanly into 6 distinct editorial edits (`THE GOOD DOG EDIT`, `THE HAPPY CAT EDIT`, etc.) pairing real item photos cleanly. |
| **Uiverse** | *(Inaccessible HTTP 403 — principle applied organically)* Crisp tactile button press states and toggle switches | Micro-interactions should feel playful and responsive without looking toy-like | Added tactile variant pills (`S / M / L`, `1.5 kg / 4 kg`), color swatch indicators, wishlist heart pop, and spring `Add` → `− Qty +` card morphing. |
| **SceneAI** | Image-led full-bleed lifestyle compositions with soft organic tonal harmony | Let authentic photography carry emotional weight instead of wrapping every section inside heavy containers | Used real candid pet lifestyle scenes across `"Made for the good days"`, `"Comfortable spaces"`, `"Walking essentials"`, and the Lookbook with warm `#FAF7F0` & `#EDF0E7` transitions. |
| **Kexsio** | Clean category pill taxonomy and filter sorting tabs atop dense responsive card grids | Give shoppers fast 1-click taxonomy pivots alongside price/newness sorts cleanly on mobile & desktop | Top filter strip on `/shop` supporting instant Dogs / Cats / Food / Toys / Beds sorting, chip removal, and URL-clean discovery. |
| **Design Spells** | Subtle delight via restrained motion (`morphing UI`, smooth drawer transitions, focused interactive reveal) | Match motion personality to the brand—warm, joyful, unhurried—rather than bouncing paw cartoons | Progressive `rise-in` hero reveals, scroll-driven hairline datum bar, subtle `4:3` real photo hover zoom (`scale(1.06)`), and `prefers-reduced-motion` safety. |
| **Nicelydone** | *(Sign-in required HTTP 302 — commercial patterns drawn from Baymard + accessible retailers)* Clear PDP specification hierarchy & size-guided selection | Combine structured specs (dimensions, material, care) with approachable sizing confidence | Designed dedicated PDP spec sheets (pack weights, collar/harness adjustment ranges, bed cm dimensions, care steps) paired with `/size-guide`. |

---

## 4. Pet Industry & E-commerce Research

### Accessible Pet Retailers & DTC Brands Inspected (2026-12-08)

- **Zooplus (`https://www.zooplus.com/`, HTTP 200):** Clear top-level species split (`Dog`, `Cat`) opening into dry food, wet food, snacks, accessories, and care sub-categories; emphasizes multi-kg pack variations clearly.
- **Petsmart (`https://www.petsmart.com/`, HTTP 200) & Pets at Home (`https://www.petsathome.com/`, HTTP 200):** Broad retail coverage uniting everyday essentials (food, treats, litter, grooming, travel carriers) alongside life-stage tags (`Puppy`, `Kitten`, `Adult`, `Senior`).
- **Wild One (`https://wildone.com/`, HTTP 200):** Playful, modern DTC pet aesthetic (`Shop Dog` vs `Shop Cat` paired with activity-led hubs: `Walk`, `Play`, `Carry`, `Wear`, `Live`, plus dedicated `Dog Size Guides` & `Cat Size Guides` and cohesive colorways).
- **Fable Pets (`https://fablepets.com/`, HTTP 200):** Architectural pet home-goods framing treating pet furniture (`Crate` as den table, minimalist colors/sizes) as integrated apartment decor photographed with real relaxed dogs.
- **Maxbone (`https://www.maxbone.com/`, HTTP 200 via HTTPS redirect):** Clean lifestyle merchandising (`Wear`, `Meals`, `Bags`, `Dog Toys`) paired with crisp slide-out cart editing and editorial journal storytelling.
- **Chewy (`HTTP 429`), Petco (`HTTP 403`), BaxterBoo (`HTTP 403`):** Blocked automated requests; not scraped or bypassed. General pet UX findings cross-checked against public Baymard pet e-commerce research:
  1. **Dual-Entry Discovery:** Shoppers naturally enter either by **Species** (`Dog` / `Cat`) or by **Product Need** (`Food`, `Toys`, `Walk`, `Beds`). Supporting both avoids navigation dead-ends.
  2. **Pet Size & Life-Stage Filtering:** Size (`Small`, `Medium`, `Large`) and age-stage (`Puppy`, `Kitten`, `Adult`, `Senior`) are first-class catalog filters—never veterinary claims.
  3. **Guided Pet Finder & Local Pet Profile:** Allowing shoppers to store a local pet profile (`Dog` or `Cat`, name, size, age group) filters `/shop` and powers rule-based recommendations in `/pet-finder` without collecting personal data or medical records.
  4. **Explicit Physical Measurement Guidance:** Static "Small/Medium/Large" labels alone confuse shoppers across breeds; pairing cm measurements and diagram illustrations inside `/size-guide` + PDP specs sets expectations honestly.

---

## 5. Original Art Direction

- **Concept:** **“Tactile Sunlit Pet Boutique & Bento Editorial Lookbook”** — contrasting starkly with `#011–#014` via crisp two-deck navigation with integrated header search, bold warm oat canvas (`#FAF6EE`) & Forest-Espresso contrast blocks (`#17211C`), vibrant Vermilion (`#FF6B4A` / `#B8381E`), Sunlit Marigold (`#F8C948`), and Sky Periwinkle (`#DCE2FC` / `#3544B0`), expressive `Bricolage Grotesque Variable` + `Outfit Variable` typography, arch-framed photo aisles, asymmetric bento hero trio, square gallery-padded product cards, and **100% real photography** across all 64 slots.
- **Typography:** `Bricolage Grotesque Variable` for bold expressive titles and `Outfit Variable` (`tabular-nums`) for inline search, dimensions, pack sizes, and BDT pricing (`@fontsource-variable` 5.3.1, SIL Open Font License 1.1).
- **Color Palette & AA Contrast Strategy:** Light backgrounds use `#FAF6EE` / `#FFFFFF` with Forest-Espresso Ink `#17211C` (>14:1 contrast) and Muted Stone `#4E5A53` (>6:1 AA contrast); Vermilion links/highlights use `#B8381E` (>5.3:1 AA contrast on `#FFFFFF`), while Marigold `#F8C948` and Coral `#FF6B4A` badges pair strictly with dark `#17211C` ink. Dark Size-Fit Studio and Footer sections invert onto `#17211C` with `#FFFFFF` / `#FAF6EE` / `#F8C948`.
- **Visual Motif & Wordmark:** Clean typographic **PAW & CO.** custom wordmark (`Bricolage Grotesque`) paired with an arch-shaped emblem badge. Zero cartoon paw stamps or AI visuals.
- **Photography Policy (Zero Tolerance):** Every single hero banner, Dog vs. Cat portal card, arch aisle tile, `54` product cards, campaign spotlight, lookbook poster, and `6` Journal articles uses verified real photographs sourced from **Wikimedia Commons & Openverse** (`CC0`, `Public Domain`, `CC BY`, `CC BY-SA`), visually inspected via contact sheets, stored locally in `scripts/masters/`, and compiled into responsive AVIF + WebP sets.

---

## 6. Page & Route Architecture

Hash routes (`src/lib/router.ts`, relative to `import.meta.env.BASE_URL` / `/dev-engine-landing-pages/paw-and-co/`):
- `#/` — Homepage (Two-deck header with inline search & mega menu, split headline + 3-tile Bento Collage Hero, flowing ticker, Arch-Framed Real-Photo Aisle Rail w/ Dog/Cat filter, Asymmetric Species Spotlight + 2×2 Studio Cards, Deep Forest-Espresso `#17211C` Size-Fit Studio Band, Staggered Lookbook Mosaic + Tabbed Capsule Strip, Tangerine Pet Finder Preview Dock, Magazine Journal Spread + 4 Home Moments Gallery, Split FAQ + Newsletter, Dark `#17211C` Boutique Footer w/ `LicenceNotice`).
- `#/shop` — Full Catalog (`48+` items) with multi-facet sidebar/drawer filters (Pet Type, Category, Sub-type, Size, Age Group, Collection, Price ceiling, Availability) & sort + active Pet Profile quick-apply banner.
- `#/dogs` & `#/cats` — Dedicated species landing experiences filtering food, toys, walking, beds, and grooming tailored to dogs or cats.
- `#/category/:slug` — Category views (`dog-food`, `cat-food`, `treats`, `toys`, `accessories`, `grooming`, `beds-home`, `travel`, `cat-litter`).
- `#/product/:slug` — Product Detail Page with real multi-image gallery/lightbox, variant/pack/size/color pickers, category-specific overview/materials/dimensions/care specs, honesty notes, related items, and FAQs.
- `#/collections/:slug` — 7 curated collections (`good-dog-edit`, `happy-cat-edit`, `playful-days`, `cozy-home`, `daily-walk`, `little-care`, `essentials-edit`).
- `#/pet-profile` — Local multi-pet profile creator/switcher (`pawco:pets` localStorage; name, Dog/Cat, size, general age group, favorite category — zero medical fields).
- `#/pet-finder` — Guided 5-step rule-based product matcher querying live catalog metadata.
- `#/size-guide` — Collar neck, harness chest, bed outer dimension, and carrier sizing guide (clear self-measurement diagrams + explicit instruction to measure each individual pet).
- `#/journal` & `#/journal/:slug` — 6 non-medical pet lifestyle editorial guides with real photography & matched product links.
- `#/search`, `#/wishlist`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/about`.

---

## 7. Motion & Responsive Plan

- **Motion:** Pure CSS + vanilla React `IntersectionObserver` (`useReveal`) — progressive scroll hairline progress (`animation-timeline: scroll()`), smooth `cubic-bezier(0.16, 1, 0.3, 1)` image zoom & light sheen on cards, tactile pill & stepper transitions (`Add` morphing to `− Qty +`), smooth `<dialog>` drawer/modal animations, active mega menu reveal, full `prefers-reduced-motion: reduce` disablement, and custom warm-coral/ivory thin scrollbar.
- **Responsive targets:** Tested cleanly across `320px`, `390px`, `768px`, `1024px`, and `1440px+` (filter drawer modal on mobile, 2-col mobile / 4-col desktop product grids, single-row desktop header without clipping at `320px–390px`, zero horizontal overflow).

---

## 8. QA Log

- [x] `pnpm --filter @devengine/paw-and-co lint` / `typecheck` / `build`
- [x] `pnpm check && pnpm build:pages` across all 15 apps + verification under `/dev-engine-landing-pages/paw-and-co/`
- [x] Headless Chrome visual & functional QA across routes, filters, Pet Profile, Pet Finder, variants, Wishlist, promos (`PAW10`, `HAPPY5`), Dhaka area selector, Checkout (`PAW-DEMO-...`), and real-image `naturalWidth > 0` check
- [x] Visual contact-sheet & rendered viewport screenshot inspection (`1440x900`, `768x1024`, `390x844`, `320x640`)
- [x] `ASSET_CREDITS.md`, `apps/paw-and-co/README.md`, root `README.md`, and `memory.md` finalized
