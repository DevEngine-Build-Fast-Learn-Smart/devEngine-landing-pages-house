# DAILYDOSE — research & art direction

> Design #014 · Slug: `dailydose` · App: [apps/dailydose](../../apps/dailydose/) · Reviewed: 2026-12-07 · Fictional modern neighborhood grocery, fresh produce, pantry & everyday essentials e-commerce concept.

## 1. Brief & brand foundation

- **Business / category:** Daily groceries, fresh produce, dairy & eggs, bakery, meat & seafood, pantry grains, snacks & beverages, and household essentials (**DAILYDOSE** — “Good Things, Every Day.”).
- **Audience:** Families, apartment residents, students, working professionals, and home cooks planning either a quick meal refill or a full weekly household restock.
- **User problem:** Online grocery buyers struggle with ambiguous pack sizes vs. unit pricing, slow repetitive quantity edits on cards, late disclosure of delivery areas/slots, exhausting item-by-item substitution friction, and disconnected recipe inspiration.
- **Primary conversion flows:** Area-aware browsing (`Dhanmondi`, `Mirpur`, `Uttara`, `Banani`, `Gulshan`, `Mohammadpur`), instant inline `+ / −` quantity steppers on cards, variable pack/weight switching with transparent BDT (`৳`) unit pricing, recipe-to-basket mapping with serving scaling, customizable Weekly Shop bundles & Shopping Lists, per-item & global substitution rules, delivery window reservation, and simulated Bangladesh checkout.

## 2. Websites reviewed & actual access status

| # | Resource | Access status | Observations applied to DAILYDOSE |
|---|---|---|---|
| 1 | [21st.dev](https://21st.dev/) | Readable (per repo audit) | Tactile segmented toggles, crisp drawer slides, and scannable commerce badges. |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | Readable | Concise positioning hierarchy and high-trust product benefit framing. |
| 3 | [Uilora web templates](https://www.uilora.com/get-started/web/templates) | Readable | Modular bento campaign bands, sticky summary sidebars, and footer structure. |
| 4 | [ForgeGUI create](https://forgegui.com/create) | Readable | Icon/asset organization reference; not used for food visuals. |
| 5 | [Uiverse](https://uiverse.io/) | HTTP 403 (blocked) | Inaccessible; zero third-party code reused. |
| 6 | [SceneAI](https://sceneai.art/) | Readable (prompts gated) | Warm daylight contrast patterns without opaque neon gradients. |
| 7 | [Kexsio websites](https://kexsio.com/websites) | Readable | E-commerce category indexing patterns only. |
| 8 | [Design Spells](https://designspells.com/) | Readable | Tactile morphing `Add` → `− 1 +` pill transitions, badge pulses, and crisp drawer motion. |
| 9 | [Nicelydone screens](https://nicelydone.club/library/screens) | Sign-in required | Not bypassed; not audited. |
| 10 | Baymard Institute (Online Grocery UX research & benchmarks) | Readable via search synthesis (2026-12-07) | Unit price adjacency, list-view pack specs, early area/slot selection, global + per-item substitution shortcuts. |
| 11 | Softliro Grosiva case study (`softliro.com/case-study/grosiva`) | Readable via search synthesis (2026-12-07) | Area-aware Dhaka zones, BDT (`৳`) pack-size switches, transparent fees, bKash/Nagad/Card/COD demo choices. |
| 12 | International supermarkets (Instacart, Ocado, FreshDirect, Aldi, Whole Foods) | Public UX observations via research synthesis | Fast inline stepper cards, shoppable recipes, starter weekly baskets, and saved staples reorder. |

## 3. Grocery retail design & product discovery findings

- **Neighborhood market warmth + digital clarity:** Rather than making the whole site uniform green, alternating Pure White (`#FFFFFF`) and Warm Cream (`#FAF8F0`) catalog grounds with deep Botanical Green (`#174D38`) anchors keeps fresh produce photography vibrant while holding legible price hierarchy.
- **Scannable product cards reduce pogo-sticking:** Grocery shoppers add 15–35 items in one session; showing pack weight (`1 kg`, `1 L`, `12 pcs`), unit rate (`৳180 / kg`), and transforming `Add` into `− N +` directly on the card eliminates redundant page loads.

## 4. Category architecture & pack-size / unit-price rules

- **Eight structured aisles:** `fruits`, `vegetables`, `dairy-eggs`, `bakery`, `meat-seafood`, `pantry-grains`, `snacks-beverages`, and `household` (6 products each = 48 centralized products).
- **Standardized units:** Every variant carries explicit `{ label, weightKgOrLOrCount, price, unitLabel }` so switching from `500 g` to `1 kg` or `2 kg` updates the pack price, normalized unit rate (e.g., `/ kg`, `/ L`, `/ 100 g`, `/ piece`), and cart line identity accurately without floating-point drift.

## 5. Cart, substitution & repeat-purchase recommendations

- **Baymard 76% substitution finding applied:** Shoppers should not have to manually configure substitutions for 20 items individually. DAILYDOSE provides **both** a global order-level default rule (*Best available match*, *Ask before replacing*, or *Do not replace — refund*) **and** per-item overrides + catalog substitute preview inside the bag and checkout.
- **Repeat purchases without accounts:** Local `dailydose:*` browser persistence tracks bag items, shopping lists, wishlist, recently added/viewed items, and a transparent *"Sample Previous Basket"* demo flow with zero fabricated customer purchase accounts.

## 6. Delivery-area, slot & Bangladesh-oriented UX patterns

- **Area selector in sticky header:** *“Shopping for: Dhanmondi, Dhaka (Demo Zone)”* with 6 Dhaka neighborhoods (`Dhanmondi`, `Mirpur`, `Uttara`, `Banani`, `Gulshan`, `Mohammadpur`), plus an explicit unsupported-area message when testing an unlisted area—never requesting browser geolocation.
- **Delivery slot reservation:** Future-consistent sample dates (Today Demo / Tomorrow Demo / Day After) with 4 windows (`9 AM–12 PM`, `12 PM–3 PM`, `3 PM–6 PM`, `6 PM–9 PM`), visible unavailable sample slots, and slot persistence into Checkout.
- **Local context:** BDT (`৳`) integer currency formatting, Dhaka/regional sample fee transparency, `DAILY10` / `FRESH5` promo codes, and visual-only demonstration payment choices (*bKash*, *Nagad*, *Card*, *Cash on Delivery*) collecting zero card/PIN/OTP credentials.

## 7. Mobile & accessibility decisions

- Mobile sticky header keeps search + area trigger + bag badge effortless on 320px–430px viewports without text collision; thumb-friendly 40px+ `+ / −` steppers on cards and cart lines; filter drawers on `<1024px`.
- WCAG 2.2 AA contrast: Botanical Green `#174D38` & Primary Charcoal `#202B24` on `#FAF8F0`/`#FFFFFF`; Muted slate `#556159` used for accessible small labels instead of lighter `#69746D` where contrast dips below 4.5:1; all promos, discounts, and out-of-stock states include clear text labels beyond color alone.

## 8. Original DAILYDOSE visual identity & asset licensing

- **Typography:** Plus Jakarta Sans Variable for friendly retail headings, Fraunces Variable for editorial produce headlines, and DM Sans Variable (`tabular-nums`) for crisp grocery pricing and pack specs.
- **Assets:** Original high-resolution category, hero basket, breakfast bakery, pantry restock, and recipe imagery generated cleanly as DevEngine concept masters (`apps/dailydose/scripts/masters/`), encoded into responsive AVIF + WebP renditions (`public/images/`), paired with original dynamic SVG packaging/produce art (`GroceryArt.tsx`) covering all 48 distinct products so every pack variant renders consistently without third-party scraping or retailer hotlinks.
- **Strict honesty:** No unverified organic certificates, farm names, nutrition claims, live inventory, or real order fulfillment.
