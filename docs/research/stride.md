# STRIDE — Research & Art Direction

> Slug: `stride` · Design ID: `016` · App: [apps/stride](../../apps/stride/) · Status: in-progress  
> Tagline: **“Every Step Makes a Statement.”**

---

## 1. Brief & Compact Single-Page Positioning

- **Business / category:** Contemporary sneaker & athletic-lifestyle footwear storefront (Design `#016` — first release in DevEngine's **compact one-page e-commerce** series).
- **Audience:** Sneaker enthusiasts, students, young professionals, daily runners, court players, and streetwear shoppers looking for a clean, immediate buying flow without multi-page complexity.
- **Core Goal:** Prove that a small footwear brand or independent sneaker boutique can deliver bold editorial art direction, real footwear photography, complete UK sizing & color variations, live search, wishlist, sliding cart drawer, and simulated checkout strictly on **one crisp scrollable landing page + interactive overlays** (max `6` main content sections + header + footer).
- **Non-Transactional Simulation Notice:** All sneakers (`STRIDE STREET 01`, `STRIDE PACE`, etc.), sample BDT (`৳`) pricing, inventory status, UK/EU length charts, promo codes (`STRIDE10`, `STEP5`), and simulated Bangladesh checkout orders (`STR-DEMO-...`) are purely demonstration data with zero external payment processing or brand partnerships claimed.

---

## 2. Reference Sweep & Uniqueness Matrix

**Inspection Date:** `2026-12-09`

### Direct Access Log (9 DevEngine References + Footwear UX Benchmarks)
- `https://21st.dev/` — **HTTP 200** (Component library & UI registry; inspected component taxonomy, search bar trigger patterns).
- `https://launches.uicomet.com/products/uilora-bc1Uu` — **HTTP 200** (Launch showcase framing & product thesis layout).
- `https://www.uilora.com/get-started/web/templates` — **HTTP 200** (UI template gallery & motion concepts including sliders, reveals, and surface framing).
- `https://forgegui.com/create` — **HTTP 200** (Dark workspace control aesthetic & asset tool landing copy).
- `https://uiverse.io/` — **HTTP 403** blocked to automated fetches; reviewed general UI element workflow via public search summaries (focused CSS button states, tactile toggles) without copying snippet code.
- `https://sceneai.art/` — **HTTP 200** (Section showcase framing high-contrast bands and atmospheric visual compositions).
- `https://kexsio.com/websites` — **HTTP 200** (E-commerce template taxonomy & compact preview card proportions).
- `https://designspells.com/` — **HTTP 429** rate-limited on direct fetch; reviewed via public search descriptions (purposeful micro-interactions & tactile transition feedback).
- `https://nicelydone.club/library/screens` — **HTTP 302** redirected to `/auth?redirect=/library/screens` (login-gated; recorded honestly as inaccessible without authentication).
- **Sneaker Retailers & UX Benchmarks:**
  - `https://www.nike.com/` (**HTTP 200**): Prominent collection taxonomy, release-drop pill cues, editorial model worn-in photography paired with crisp footwear silhouettes.
  - `https://www.on.com/en-ch/` (**HTTP 302 → 200**): Activity-led footwear discovery (`Running`, `Trail`, `Lifestyle`, `Training`, `Tennis`), sparse technical labels (`IBM Plex Mono`-style specs), generous light spacing around sneakers.
  - `https://www.asics.com/` (**HTTP 302** regional redirect) & `https://www.puma.com/` (**HTTP 301 → about.puma.com**); `https://www.adidas.com/` (**HTTP 403**), `https://www.hoka.com/` (**HTTP 403**), `https://www.newbalance.com/` (fetch failed).
  - `https://baymard.com/research/footwear` & `https://baymard.com/industries/footwear-ux` (**HTTP 200**): Critical footwear UX findings validated directly below.

### Reference Uniqueness Matrix (All 9 Mandatory References)

| Reference | Unique characteristic observed | Design lesson | Original STRIDE application |
|---|---|---|---|
| **21st.dev** | High-density command-style component index (`⌘K` instant lookup, sharp pill tags, crisp dark/light surface framing) | Frictionless fast filtering & keyboard-friendly search modals beat slow multi-page navigation | Built an instant header & keyboard Search Overlay (`search`), instant Collection switcher bar, and compact variant controls |
| **UIComet (Uilora Launch)** | Single-hero product thesis paired immediately with focused interactive utility and concise social proof | A compact one-page product showcase sells clarity and craft faster than long feature walls | Structured STRIDE strictly into 6 tight sections (`Hero`, `Shop by Collection`, `The Next Pair`, `Editorial Campaign`, `Why STRIDE`, `Newsletter + Footer`) |
| **Uilora Templates** | Experimental image sliders, interactive visual trails, liquid reveal transitions, and bold full-bleed motion surfaces | Intentional entrance timing and smooth photo zoom/swap transitions keep visual energy crisp without gimmicks | Applied GPU-accelerated hero typographic stagger, smooth photo swap hover on sneaker cards, and clean CSS drawer/modal transitions |
| **ForgeGUI** | Crisp `#111` technical dark surface framing paired with vibrant electric accent CTAs and concise modular readouts | Dark utilitarian controls anchor light photography cleanly when kept sparse and structured | Paired Pure White / `#F6F5F1` footwear galleries with `#111111` STRIDE Black hero/campaign blocks and electric `#FF5A24` signal accents |
| **Uiverse** | Tactile small-scale controls (recorded 403 directly; reviewed public summaries of micro-interactive buttons & state switches) | Micro-feedback on size pills, wishlist hearts, and add-to-bag state makes static e-commerce feel physical | Created bespoke exposed UK shoe size selector buttons with crisp active rings, disabled crossed patterns (`not-allowed`), and animated bag count badges |
| **SceneAI** | Atmospheric section framing built around alternating light/charcoal rhythm and strong image contrast | Alternating light editorial galleries with deep charcoal campaign spreads prevents visual fatigue | Alternated crisp dark architectural `#111111` Hero (`EVERY STEP MAKES A STATEMENT.`) with bright `#F6F5F1` product studio & `#171717` editorial bands |
| **Kexsio Websites** | Tightly disciplined showcase hierarchy balancing typographic identity cleanly beside visual previews | Every vertical scroll screen should earn its height cleanly — especially on a compact storefront | Controlled card density (`8` visible initially with one-click `"Show All 12 Pairs"` expansion without adding vertical bloat) |
| **Design Spells** | Purposeful delightful UI details (429 direct limit; public archive notes spring micro-feedback & clean hover cues) | Micro-interactions work best when they reward authentic user tasks (picking size, saving pairs, confirming bag additions) | Added non-blocking toast confirmations, quick-size pill reveal/drawer triggers, and clean modal gallery thumbnail cycling |
| **Nicelydone Screens** | Real-world commercial app screens & checkout flows (302 gated behind login; documented honestly as inaccessible) | Reliable footwear stores isolate checkout & cart friction away from discovery clutter | Consolidated Bag Drawer (`slide-over`) and Bangladesh Demo Checkout Modal (`bKash`, `Nagad`, `Card`, `COD`) cleanly onto the single landing page |

---

## 3. Sneaker Industry & Footwear UX Findings

1. **Exposed Shoe Size Buttons (Never Hidden Dropdowns):** Baymard footwear research emphasizes showing every shoe size (`UK 6` – `UK 11`) as visible clickable buttons, never hiding sizes inside a `<select>` dropdown.
2. **Non-Color-Only Unavailable States & Size Validation:** Unavailable sneaker sizes must be clearly disabled with typography strike/dashed border (`disabled`, `line-through`, `aria-disabled`) rather than subtle tint differences alone, and users must pick an available size before adding a pair to the bag (`no arbitrary default silent size`).
3. **Color Swatch Transparency & Image Honesty:** Expose interactive color swatches on cards and Quick View modals; only switch photos when a genuine distinct real photograph exists, and clearly state the active colorway text (`Phantom Black / Orange`, `Chalk Ivory`, etc.).
4. **Worn Lifestyle Context + Isolated/Angled Pairs:** Pair studio sneaker angle shots with worn-in urban street photography (`Built for the Everyday` campaign + worn secondary views in Quick View) so buyers judge silhouette bulk and scale realistically.
5. **Contextual UK → EU & Foot Length Chart:** Pair UK sizes (`UK 6`–`UK 11`) with illustrative EU sizes and millimeter/centimeter foot lengths (`25.0 cm`–`29.5 cm`), clearly labeled as an illustrative sizing guide noting that fit differs across models.

---

## 4. Original STRIDE Art Direction & System

- **Palette (`#111111` STRIDE Black, `#FFFFFF` Pure White, `#F6F5F1` Soft Off-White, `#242424` Graphite, `#FF5A24` Electric Orange / `#D83F0E` AA Signal Orange text on light grounds, `#F0EDE5` Pale Cream, `#DAD4C8` Muted Sand).**
- **Typography:**
  - Display: `@fontsource-variable/sora` (`clamp(2.5rem, 6vw, 5.2rem)`, tight `-0.04em` athletic uppercase/editorial presence).
  - UI & Body: `@fontsource-variable/inter` (clean, legible neutral body & card text).
  - Technical / Sizing / SKU / Pricing Specs: `@fontsource/ibm-plex-mono` (`UK 6–11`, `BDT ৳`, model codes `STR-01`–`STR-12`).
- **Wordmark:** Bold geometric **STRIDE** wordmark paired with a minimal diagonal three-bar stride emblem (`no generic sneaker shoe clipart`).
- **One-Page Architecture (`6` Content Sections + Sticky Nav + Compact Footer):**
  0. Sticky Navigation (`STRIDE`, `Shop`, `Lifestyle`, `Running`, `Training`, `New Drops`, `Search`, `Wishlist`, `Bag`) + Mobile Drawer.
  1. **Section 01 — Hero Campaign:** Dark `#111111` architectural asymmetrical editorial composition (`NEW COLLECTION / 2026`, `"EVERY STEP MAKES A STATEMENT."`, large featured real campaign photography, dual CTA buttons).
  2. **Section 02 — Shop by Collection:** `4` compact photographic category cards (`Lifestyle`, `Running`, `Training`, `Court`) with live catalog counts that smoothly filter & scroll/update the product grid below.
  3. **Section 03 — Featured Sneakers (`THE NEXT PAIR.`):** Collection filter tabs (`All (12)`, `Lifestyle`, `Running`, `Training`, `Court`), optional compact `In-Stock / New Drops` toggle, `8` real-photo sneaker cards (`4`-col desktop grid) with `"Show All 12 Pairs"` reveal toggle.
  4. **Section 04 — Editorial Sneaker Campaign (`BUILT FOR THE EVERYDAY.`):** High-contrast lifestyle sneaker worn photography spread with direct scroll/filter CTA (`Find your stride`).
  5. **Section 05 — Why STRIDE:** `4` restrained principle blocks (`Thoughtful Everyday Style`, `Comfortable Everyday Choices`, `Easy Size Selection`, `Simple Shopping Experience`) using sparse monospace numbering and thin hairline dividers.
  6. **Section 06 — Newsletter (`STAY IN STEP.`) & Compact Footer:** Local email capture form + collection/overlay links + DevEngine ownership & `LicenceNotice`.

---

## 5. Image Sourcing Strategy (Real Sneaker Photography Only)

All hero visuals, 4 collection thumbnails, editorial worn-sneaker spread, and **12+ distinct fictional sneaker product galleries** will source verified open-licensed real photographs from **Wikimedia Commons & Openverse** (`CC0`, `Public Domain`, `CC BY`, `CC BY-SA`), visually verified via contact sheets to reject:
- Cartoon/vector sneaker illustrations or AI renders
- Prominent conflicting retail watermarks
- Blurry or off-subject frames
- Identical photo repetition across distinct products

All approved masters will be stored in `apps/stride/scripts/masters/` and compiled into responsive AVIF & WebP sets (`480w`/`960w` editorial + `og-image.jpg`; `360w`/`720w` products) with complete source attribution recorded in `ASSET_CREDITS.md`.

---

## 6. QA Log

- [x] Visual contact-sheet verification & `build-images.sh` responsive encoding complete
- [x] `pnpm --filter @devengine/stride lint` / `typecheck` / `build`
- [x] `pnpm check && pnpm build:pages` across all 16 apps (`/dev-engine-landing-pages/stride/`)
- [x] Headless Chrome functional & responsive QA (`320px`, `390px`, `768px`, `1024px`, `1440px`), Quick View, Size Selector (`disabled` unavailability + required pick), Size Guide, Search, Wishlist, Bag Drawer, Bangladesh Demo Checkout (`STR-DEMO-...`), and `naturalWidth > 0` check on every image
- [x] `ASSET_CREDITS.md`, `apps/stride/README.md`, root `README.md`, and `memory.md` finalized
