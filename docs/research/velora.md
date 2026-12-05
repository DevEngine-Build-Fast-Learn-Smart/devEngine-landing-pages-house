# VELORA — research & art direction

> Slug: `velora` · App: [apps/velora](../../apps/velora/) · DevEngine design #003 · Status: preview
> Research date: **2026-12-05**. A source is recorded as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed.

## 1. Brief

- **Category:** luxury fashion e-commerce. VELORA is a fictional contemporary house: refined ready-to-wear, modern tailoring, knitwear and leather accessories.
- **Audience:** fashion-conscious and design-conscious shoppers, and professionals building lasting wardrobes.
- **Conversions:** discover the collection → browse and filter → quick view → add to bag. Secondary: wishlist, lookbook, journal, newsletter.
- **Personality:** sophisticated, refined, minimal, confident, timeless, expressive — luxury through restraint.
- **Not claimed:** no real inventory, orders, payments, accounts, shipping or returns terms, certifications, material origins, handmade production, reviews or sales rankings.

## 2. Sources visited

Method: automated HTTP fetches with no JavaScript execution, so client-rendered galleries, hover states and drawers were not seen.

### Fashion commerce references

| Source | Access | Observations (principles only) |
|---|---|---|
| [TOTEME](https://toteme.com/) | ✅ 200 (homepage, bags) | **Taxonomy:** Women → New In, Ready-to-wear, Bags, Shoes, Jewelry, Accessories. **Campaigns:** paired tiles in mixed ratios (4:5 next to 9:16). **Product cards:** name, price and several thumbnails (front/back/detail). **Filters:** "Show [count] items" and "Reset all filters". **Bag:** a drawer with "Your cart is empty", a subtotal and "Continue shopping". **Service:** a dedicated area (FAQ, shipping, returns, appointments). **Voice:** plain and formal. |
| [Jacquemus](https://www.jacquemus.com/) | ❌ 403 | Blocked. Not reviewed. |
| [COS](https://www.cos.com/) | ❌ 403 | Blocked. Not reviewed. |
| [The Row](https://www.therow.com/) | ✅ 200 (homepage, handbags) | **Navigation:** sparse; collections organised by season, plus "Shop by Look". **Product cards:** name, price and a colour count ("2 colors") with colours as text rows. **Badges:** text only ("Sold out", "Pre-order"). **Filters:** colour, sub-category, availability. **Header:** "Bag (0)". **Bag drawer:** "As you browse, save items…". **Voice:** almost no copy. |
| [LOEWE](https://www.loewe.com/) | ✅ 200 (homepage, bags) | **Navigation:** craft- and story-led ("Art & Craft", "Stories"). **Product tiles:** "+ Colour" affordances, with seasonal campaign tiles placed inside the product grid. **Controls:** "Filters" and "Sort by". **Service:** "Book an appointment". **Voice:** lyrical and craft-led. |
| [SSENSE](https://www.ssense.com/) | ❌ 403 (both URLs) | Blocked. Not reviewed. |

### DevEngine reference library (re-checked)

| Source | Access | Relevance |
|---|---|---|
| 21st.dev | ✅ | No e-commerce or cart category. Cards (1,780) and navigation menus were general pattern references. |
| UIComet · Uilora | ✅ | A product-listing presentation; not a fashion layout. |
| Uilora templates | ✅ | No e-commerce category. Its bento and grid patterns were general references. |
| ForgeGUI | ✅ | A game-asset generator; not relevant. |
| Uiverse | ❌ 403 | Not reviewed. |
| SceneAI | ✅ | A prompt library with no commerce category. Nothing used. |
| Kexsio | ✅ | E-commerce items found: "Fashion Store" (HTML/CSS/JS), "Streetwear Store" (Next.js + GSAP), "E-commerce Shoe Store" (React + R3F). Names and stacks only. |
| Design Spells | ✅ | "Smooth transitions when browsing looks", which informed the lookbook's crossfading spreads. |
| Nicelydone | 🔒 sign-in | Not reviewed. |

## 3. E-commerce interaction patterns adopted (in VELORA's own form)

| Pattern observed | VELORA implementation |
|---|---|
| Item count plus "Reset all filters" (TOTEME) | Live "N pieces" count, "Reset all", removable active-filter chips, and an empty state with a reset action. |
| Colour shown as text rows or counts (The Row) | Card swatches are labelled for screen readers ("Available in Camel and Black"). Quick view names the colour in text ("Colour — Camel"), never by swatch colour alone. |
| Text-only badges (The Row) | Small caps badges ("New season", "Evening"). No urgency or scarcity tactics. |
| Bag drawer with empty state and "Continue shopping" (TOTEME, The Row) | A side drawer on desktop and full width on phones. Line items show colour, size and unit price, with quantity steppers, remove and subtotal. An honest **checkout notice** replaces payment. |
| Campaign tiles inside the grid, with craft storytelling (LOEWE) | Editorial sections (campaign, craftsmanship, lookbook, journal) sit between commerce sections. The craft copy stays at concept level. |
| Shop by look (The Row) | Each lookbook spread has "Shop the look", which opens that product's quick view. |
| Appointments and service areas (TOTEME, LOEWE) | A client-care accordion with clearly *illustrative* service concepts and a configurable `mailto:`. |

## 4. Visual identity

- **Concept: "the masthead".** VELORA reads like a fashion magazine laid out on paper:
  - a high-contrast Didone wordmark and headlines
  - fine uppercase labels
  - hairline rules
  - large unretouched-feeling photography
  - an oxblood signature used sparingly
- **Distinct from FORMA Atelier** (warm ivory, a soft Cormorant serif, architectural drawing motifs): VELORA is paper-white and ink-black, with Bodoni's contrast and sharp, square UI.
- **Distinct from NEXORA AI:** dark, technical and code-drawn — a different world entirely.
- **Palette:**

  | Token | Value | Use |
  |---|---|---|
  | paper | `#FFFFFF` | Main background |
  | ivory | `#F5F2ED` | Editorial bands |
  | sand | `#E7E0D5` | Image placeholder |
  | stone | `#D5D0C8` | Rules, borders |
  | ink | `#191816` | Text, dark bands |
  | charcoal | `#282622` | Philosophy band, hero curtain |
  | oxblood | `#71363F` | Accent, button hover, selection |
  | muted | `#66625B` | Secondary text. Darkened from the brief's `#77746F` for AA |
  | mist | `#BDB6AB` | Secondary text on dark |

  - Measured contrast is ≥ 5.43:1 for all text pairs.
  - Taupe and bronze are used only decoratively, since they fail AA at body sizes.
- **Typography** (both SIL OFL, self-hosted via Fontsource):
  - **Bodoni Moda Variable** for display. Optical sizing is on, so the hairlines stay refined at 160px and sturdy at 24px.
  - **DM Sans Variable** for UI, prices (tabular numerals) and body.
  - `clamp()` scale: the hero runs from 46px to 168px.
- **Layout:**
  - **Grid and widths:** a 12-column grid and a 100rem maximum width. Images are capped by containers on ultra-wide screens.
  - **Asymmetric editorial spreads:** the brand intro is 4 + 7 columns. The category spread is a 6-column lead plus a 3/3 and 2/2/2 arrangement. The craft triptych steps 0 / 6rem / 12rem. The Edit is a lead piece plus an indexed list.
- **Motion:**
  - **Curtain reveals:** images unveil top to bottom like a lifting runway screen.
  - **Hero:** a charcoal curtain lifts away while the photograph settles from 1.10× to 1.02×. The photo itself is never hidden, which keeps LCP fast.
  - **Headline:** a masked line rise.
  - **Buttons:** a fill sweeps in from the left.
  - **Product cards:** the alternate photo crossfades in on hover.
  - **Wishlist:** a heart pop.
  - **Overlays:** drawers slide in and quick view rises.
  - **Imagery:** scroll-driven drift on editorial images, where the browser supports it.
  - **Reduced motion:** everything is static.

## 5. Image sourcing strategy

- **Count and sources:** 43 photographs from Unsplash and Pexels.
- **Licence checks:** each photo page was opened and its licence wording confirmed on 2026-12-05. Unsplash+ photos were excluded.
- **Rejected candidates:** photos named after brands (e.g. a description naming a fashion label), photos with visible device or brand logos, embossed brand names on products, and brand-owned uploader accounts.
- **Checked at 800px:** flagged images (belt, boots, blazer, shirt, weekenders). No legible brand was found. One weekender has a small blank embossed square; another sits on an unrelated newspaper.
- **Product photography:** faceless shots preferred (product only, cropped figures, back views). Editorial and campaign images include visible faces.
- **Copy matched to photos:** product copy was adjusted to describe what is actually photographed. For example:
  - wide-leg crêpe trousers rather than "wool"
  - a slip dress, an off-shoulder gown and pebbled leather
  - colour options listed with the photographed colourway first; the quick view notes "Photography shows Camel" when another colour is selected
- **House grade:** `saturate .82 · contrast 1.03 · sepia .04` unifies the sources.
- **Formats:** AVIF and WebP renditions; widths 480/800/1200 for products, 640/1024/1600 for editorial, 960/1600/2400 for the hero. Regenerate with `apps/velora/scripts/build-images.sh`.

## 6. Responsive strategy

| Width | Behaviour |
|---|---|
| 320–415px | Menu, search and bag in the header; account and wishlist move into the menu. Portrait hero photo with its own focal point. Two-column product grid with the first New Season item spanning both. Filters as a **bottom sheet**, quick view as a bottom-aligned full-width sheet, and the bag as a full-width drawer. Chips scroll horizontally inside their own row. |
| 416–767px | The wishlist icon appears; account from 640px. Two-column grids; lookbook images stack. |
| 768–1023px | Landscape hero. 12-column editorial spreads, a three-column product grid, and lookbook spreads with a secondary image and detail. |
| ≥ 1024px | Full masthead navigation with mega-menu and a four-column product grid. Hover-only affordances (alternate image, quick-view bar) appear only on hover-capable devices. |
| ≥ 1600px | Content capped at 100rem; campaign images keep their ratios. |

## 7. Originality decisions

- No layout, copy, logo, imagery or code was taken from any reference.
- The VELORA name, wordmark, product names, copy and catalogue are original.
- Patterns such as filters, bag drawers and badges are generic e-commerce conventions, rebuilt in VELORA's own visual language.

## 8. Licensing considerations

- The Unsplash and Pexels licences allow commercial use but **prohibit selling the photos unaltered**. They're suitable for this public demo. **Do not bundle them in a paid source download:** ship placeholders or confirm the licence position first.
- Photos with identifiable people come without model releases from the platforms. That's fine for an editorial demo, but avoid implying endorsement, and review before any advertising use.
- The photos show real garments; on the page they illustrate fictional products.
- Fonts are OFL 1.1.
- The DevEngine licence notice is in the footer.

## 9. QA log (2026-12-05, local Pages preview at `/dev-engine-landing-pages/velora/`)

- [x] Lint, typecheck, build and `build:pages` pass. The hero preload links carry the correct base path.
- [x] **Viewports:** all 21 are clean. Fixed along the way: a 27px overflow at 320px caused by a decorative rule inside an implicit grid column.
- [x] **Commerce suite:** 67/67 checks pass, with 0 console errors. Fixed along the way:
  - the mega-menu's hover-then-click toggle
  - tampered localStorage bag lines inflating the bag count
  - a doubled scroll offset on the shop
  - **Coverage — browsing:** announcement bar, mega-menu, category tiles, chips, search with empty and clear states, three sorts, combined filters, chips and reset.
  - **Coverage — product and bag:** quick view (gallery, colour, unavailable sizes, size required, quantity), add to bag, subtotal maths, steppers, remove, persistence and sanitising, honest checkout notice, empty bag, wishlist and its hand-off to quick view.
  - **Coverage — editorial and service:** lookbook (buttons, arrow keys, tabs, shop the look), Edit, journal dialog, client-care accordion and mailto, newsletter (validation and honest message), account notice.
  - **Coverage — other:** licence notice, mobile menu, mobile bottom-sheet filters, mobile quick view and bag, deep link and refresh, reduced motion.
- [x] **Lighthouse** (local server, no compression):
  - Mobile: 99 / 100 / 100 / 100 (Perf / A11y / BP / SEO). LCP 1.6s, CLS 0.001.
  - Desktop: 100 / 100 / 100 / 100.
  - Mobile performance was 87 (LCP 4.1s) before the hero preload and the non-clipping curtain unveil were added.
