# GLOSSÉ — research & art direction

> Design #012 · Slug: `glosse` · App: [apps/glosse](../../apps/glosse/) · Reviewed: 2026-12-06 (updated 2026-12-07) · Fictional premium beauty e-commerce concept.

## 1. Brief

- **Business / category:** Premium Beauty, Skincare, Cosmetics, Fragrance & Personal Care (`GLOSSÉ` — “Your Ritual. Your Radiance.”).
- **Audience:** Skincare shoppers, makeup users, fragrance enthusiasts, everyday self-care shoppers, and gift buyers.
- **Conversion goals:** Product discovery via Beauty Finder, Shade Finder, Routine Builder, Curated Collections, and an honest non-commercial bag/simulated checkout flow (BDT `৳` sample pricing, Bangladesh initial country).
- **Brand personality:** Calm, editorial, tactile, expressive, warm, approachable.

## 2. Reference sweep

| # | Reference | Access | Observations applied |
|---|---|---|---|
| 1 | [21st.dev](https://21st.dev/) | Readable | Composable React/Tailwind section rhythm and crisp micro-interactions. |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | Readable | Concise value-proposition framing. |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | Readable | Editorial hero composition, bento/asymmetric category grids, and mega-menu navigation structure. |
| 4 | [ForgeGUI](https://forgegui.com/create) | Readable | Game-UI asset tool; not relevant to luxury beauty direction. |
| 5 | [Uiverse](https://uiverse.io/) | HTTP 403 | Blocked; no code or patterns reused. |
| 6 | [SceneAI](https://sceneai.art/) | Readable (prompts gated) | Editorial visual pacing and warm neutral surfaces; no prompt text copied. |
| 7 | [Kexsio websites](https://kexsio.com/websites) | Readable | E-commerce category taxonomy conventions only. |
| 8 | [Design Spells](https://designspells.com/) | Readable | Restrained drawer slide, swatch ring selection, and micro-interaction restraint. |
| 9 | [Nicelydone screens](https://nicelydone.club/library/screens) | Sign-in required | Not bypassed; not audited. |
| 10 | Beauty retailers (Glossier, Rhode, Fenty, Rare Beauty, Aesop, The Ordinary, Sephora, Charlotte Tilbury) | Mixed (homepages readable; some PDPs JS-gated/rate-limited) | Observed shade-range depth/undertone grouping, routine-step sequencing, texture storytelling, and transparent non-medical copy conventions abstractly. |
| 11 | [Baymard Health & Beauty UX](https://baymard.com/research-articles/health-and-beauty-ux-research) | Readable | Text-labelled colour swatches (never colour alone), visible variant state, gallery-first PDP with thumbnails/zoom, inline variant editing in cart, and compact guest checkout. |

## 3. Original art direction

- **Concept:** “Soft objects, clear choices” — warm Porcelain (`#FAF8F5`), Warm White (`#FFFDFC`), Soft Cream (`#F1EBE4`), and Espresso (`#302422`) surfaces, using Rosewood (`#A65D68`, text-safe `#8C4752`) and Dusty Rose (`#D8B6B4`) strictly as deliberate accents rather than a pink template wall.
- **Typography:** Cormorant Garamond Variable (roman + italic) for editorial serif headlines and DM Sans Variable for UI, forms, and tabular BDT (`৳`) prices.
- **Visual packaging & imagery:** Every one of the 29 fictional products features an original SVG vessel (`ProductArt.tsx`) that dynamically updates its finish/pigment colour when selecting shades, paired with 9 original generated unbranded editorial still lifes encoded into responsive AVIF + WebP (`scripts/build-images.sh`).

## 4. Architecture & key features

- **29 fictional sample products** across Skincare (8), Makeup (5), Fragrance (6), Body & Hair (5), and Tools & Accessories (5), including all 25 PDF-named products (`SOFT RESET`, `DEWDROP`, `QUIET CURRENT`, `CLOUD VEIL`, `NIGHT BLOOM`, `SKIN VEIL`, `SOFT SCULPT`, `PETAL FLUSH`, `SATIN TRACE`, `LASH THEORY`, `NO. 01`, `SUNROOM`, `AFTERGLOW`, `VELVET AIR`, `QUIET HOUR`, `SILK THEORY`, `CLOUD WASH`, `GLOSS VEIL`, `SOFT FORM`, `RITUAL`, `SCULPTED STONE`, `EVERYDAY`, `CLOUD BRUSH`, `PRECISION`, `MINI RITUAL`).
- **Complete multi-view hash routing:** `#/`, `#/shop`, `#/category/:slug`, `#/product/:slug`, `#/collections`, `#/collections/:slug`, `#/beauty-finder`, `#/shade-finder`, `#/routine-builder`, `#/ingredients`, `#/journal`, `#/journal/:slug`, `#/rituals`, `#/search`, `#/wishlist`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/about`.
- **Interactive shopping & discovery:** Mega-menus, global Search Overlay with recent searches, Quick View modal, Slide-over Bag Drawer + Full Cart page with inline shade/size switching and demo promo codes (`GLOSSE10`, `RITUAL5`), simulated checkout with Bangladesh default and `GLS-DEMO-...` confirmation, camera-free manual Shade Finder, 6-step deterministic Beauty Finder, and 3–5 step Skincare Routine Builder.

## 5. Motion, accessibility & licensing

- **Motion:** Hero settle, progressive below-the-fold scroll reveals (`useReveal`), smooth `<dialog>` modal/drawer transitions, swatch rings, and hover reveals; all disabled under `prefers-reduced-motion`.
- **Accessibility:** Semantic landmarks, native `<dialog>` focus trapping, `aria-pressed` / `aria-selected` / `aria-invalid` states, text labels on every shade swatch, AA-verified contrast (`#8C4752` and `#655C56` on light surfaces), and 44px+ interactive touch targets.
- **Commercial honesty:** No clinical claims, dermatologist certifications, real reviews, or real transactions. Mandatory DevEngine `LicenceNotice` included in the footer.

## 6. QA log

- [x] `pnpm --filter @devengine/glosse lint` / `typecheck` / `build`
- [x] `pnpm build:pages` across all 12 apps under `/dev-engine-landing-pages/glosse/`
- [x] Interactive & responsive browser verification across desktop and mobile viewports
