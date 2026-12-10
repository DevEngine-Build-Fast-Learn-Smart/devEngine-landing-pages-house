# SOLAIRE — research & art direction

> Slug: `solaire` · App: [apps/solaire](../../apps/solaire/) · Design #020 · Status: preview
> Compiled 2026-12-10. Only research that was actually completed is recorded here; gaps are listed in §11.

## 1. Brief

- **Business / category:** fictional contemporary-eyewear (sunglasses) store; compact one-page e-commerce.
- **Audience:** style-conscious shoppers looking for a distinctive frame, gift buyers, and people who want to compare silhouettes quickly.
- **Primary conversion:** choose a frame colour and lens tint in the quick view and add to bag. **Secondary:** shop by style, frame finder, wishlist, search, newsletter.
- **Personality:** refined, warm, editorial, confident, quiet.
- **Facts supplied by the user:**
  - Name SOLAIRE and tagline "See the World Differently."
  - Section headlines, hero copy and the six style blurbs.
  - Frame codes SOL 01–14.
  - The nine-colour palette.
  - Finder questions and options.
  - Newsletter copy and the exact demo-checkout message.
  - SEO title and description.
- **Explicitly excluded by the brief:**
  - UV, UV400, polarisation and medical claims, and any "100% UV PROTECTION" badge.
  - AI wording for the finder.
  - Face scans, webcams, biometrics and virtual try-on.
  - Invented contact details, purchase URLs or licensing.

## 2. Access status (this session)

| Source | Access | How |
|---|---|---|
| Root `memory.md`, `CLAUDE.md`, previous compact stores (#016–#019) | Read | Local repository |
| 21st.dev (`/s/product-card`), Uilora on UIComet, Uilora templates, ForgeGUI, SceneAI, Kexsio, Design Spells | Loaded (HTTP 200, text content only) | Web fetch via research sub-agents, 2026-12-10 |
| Uiverse | **Failed: HTTP 403** | Not retried |
| Nicely Done library | **Only the sign-in gate loaded**; library screens were not visible | — |
| Unsplash photo pages (23 final photos, plus candidates) | Loaded | Web fetch via sub-agents; direct `curl` of photo pages was blocked in this environment |

Fetches returned page text, not rendered pages. Visual and motion observations about the nine references are therefore limited to what that text describes.

## 3. Nine-reference matrix

| # | Reference | Unique characteristic observed | Design lesson | Original SOLAIRE application |
|---|---|---|---|---|
| 1 | [21st.dev](https://21st.dev/) | The product-card search returned about 80 community components ("Product Card", "Interactive Checkout", "Tilt Effect"). Each is installed into your own repo rather than imported as a package | Own the components; avoid a black-box UI dependency | SOLAIRE reuses and restyles the repo's own store layer (Modal, drawers, checkout) from #016–#019. No UI library was added |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | A launch page that sells breadth ("700+ components") with little visual detail | One coherent system beats many parts | One token set drives everything: the palette, 2 px corners, uppercase tracked labels, and one aperture motif |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | Categories such as Cards, Gallery Grids, Magnetic Cursor, Scroll Reveals and "Kinetic" typography | Name a motion idea and keep to it | SOLAIRE's named idea is **"solar horizon / lens aperture"**. It drives the iris-open hero, the circle-reveal editorial, the round finder lens and the horizon rule |
| 4 | [ForgeGUI](https://forgegui.com/create) | A game-asset generator that takes a style reference; not a storefront | A single style reference keeps imagery consistent | One photo direction throughout: warm daylight, sand, stone and skin tones, frames as the subject, no visible brands |
| 5 | [Uiverse](https://uiverse.io/) | **Not accessible (HTTP 403)** | — | No influence recorded |
| 6 | [SceneAI](https://sceneai.art/) | Prompt cards with a direct "Copy Prompt" action on each tile | Put the main action on the card | Product cards carry Save, Quick view and Add on the image. Finder results carry View Frame inline |
| 7 | [Kexsio websites](https://kexsio.com/websites) | Category chips plus sort tabs ("Newest", "Trending") and a "Fashion Store" category | Chips plus sort make a grid scannable | Style filter chips (`aria-pressed`), a sort select (featured / price / newest), and a live "Showing N frames" status line |
| 8 | [Design Spells](https://designspells.com/) | A catalogue of small interaction details; one entry notes "smooth transitions when browsing looks" | Delight sits in transitions between states | The style strip widens on hover or focus, images iris open in the quick view, the colour-preview glyph updates live, and the heart pulses on save |
| 9 | [Nicely Done screens](https://nicelydone.club/library/screens) | Only the sign-in gate was visible | — | No influence recorded beyond the store conventions already in the repo |

## 4. Uniqueness matrix against earlier DevEngine stores

| Store | Signature | How SOLAIRE differs |
|---|---|---|
| #014 DailyDose | Bright retail grocery greens, citrus accents, category tiles | Warm neutral luxury palette; style slices instead of category tiles; serif display |
| #015 Paw & Co. | Oat gallery with coral and periwinkle, playful animated pet scene | No illustration or play scene; restrained, photographic and editorial |
| #016 STRIDE | Monochrome athletic contrast with electric orange, size-fit studio | No saturated accent; gold used sparingly; the fit guide explains printed frame numbers, not shoe sizing |
| #017 ROAST & RITUAL | Espresso dark surfaces, DM Serif uppercase display, mono price labels | DM Serif is shared but used in **mixed case with italic accents** on ivory, not uppercase on dark. Inter for UI; no mono face |
| #018 NOTEFORM | Pastel paper sheets, Fraunces, configurable stationery with cover personalisation | Two option axes only (frame × tint); no personalisation; squared, not paper-like |
| #019 ROOTED | Arched media, soil-line rule, pot configurator, care data | **No arches.** The finder photo was first drafted as an arch, then changed to a circular lens because it echoed ROOTED. Geometry is circles and straight horizons |

Patterns unique to SOLAIRE in this collection:
- The full-height **style-slice accordion** (flex-grow strip).
- **Iris and aperture** reveals.
- A live **SVG colour-preview glyph** for frame and tint.
- A printed-measurement **fit diagram**.

## 5. Animation direction from root `memory.md`

`memory.md` has **no dedicated list of animation-inspiration websites**. What it does contain, and what was followed:

- Design Spells is named in the reference list for interaction and motion research.
- **Motion conventions:**
  - Use CSS transitions and animations first, with no animation library unless it materially helps.
  - Respect `prefers-reduced-motion`.
  - Keep reveal content visible by default and arm only below-the-fold items from script.
  - Never hide the LCP image with clip-path or opacity; animate an overlay instead.
  - Use CSS scroll-driven animation only as progressive enhancement.

The SOLAIRE motion system, "light through an aperture", uses no library:

- **Hero:** an iris-open overlay (a radial mask driven by `@property --ap`) sits over a photo that is painted from the first frame. The photo settles from a slight scale, the headline lines rise out of masks, and the horizon rule draws across.
- **Editorial:** the photo opens from `circle(4%)` to the full frame when the section is revealed.
- **Grid:** cards stagger in, and finder results stagger.
- **Overlays:** dialogs pop, drawers slide, and the quick-view image irises in.
- **Small details:** a heart pulse on save, a count bump, and a stamp on the demo-order confirmation.
- **Scroll:** one `view()` drift on the editorial photo, only where supported.
- **Constraints:** no loops, particles or parallax stacks. Everything is off under reduced motion.

## 6. Original art direction

- **Concept:** a quiet, sunlit editorial shop where every frame is seen through a lens: circles, horizons and warm light.
- **Typography:** DM Serif Display (regular and italic, OFL, Fontsource 5.3.0) for display and frame names. Inter Variable (OFL, Fontsource 5.3.0) for UI and body. Uppercase letter-spaced labels for buttons and eyebrows.
- **Palette:** the brief's palette. Ivory and natural white lead, deep black and charcoal carry text and solid buttons, and sand and grey form card grounds. Champagne gold is used only for the wordmark "A", the lens ring, the hero rule and small accents. Muted bronze is used for small labels.
- **Wordmark:** "SOLAIRE" with a gold "A", plus a mark of a half sun resting on a horizon above two short lines. The favicon is the same mark on black.
- **Composition:**
  - A full-bleed hero photo with a left-weighted headline.
  - A horizontal strip of six tall style slices. On desktop the hovered or focused slice widens (a flex-grow accordion); below 1024 px the strip becomes a horizontal scroll-snap row.
  - A square-card collection grid on sand.
  - A split editorial with a circle-reveal photo and a figure caption.
  - A finder card beside a circular lens photo with a gold ring and a "no camera, no face scan" badge.
  - A dark footer with the newsletter.
- **Imagery:** real photographs only. People wearing frames in daylight, plus product-style frame shots on neutral grounds.

## 7. Frame finder and fit guide

- **Wording:** the finder is described as "three questions". It is not called AI, a recommendation engine or face analysis, and it never asks for a photo or camera.
- **Scoring:** silhouette +3, finish +2, look +1. Ties keep catalogue order, and the top three are shown with reasons. Example: Aviator + Black + Classic returns SOL 07 Classic Aviator first, preset to Matte Black.
- **Fit guide:** covers lens width, bridge width, temple length and lens height. A diagram labels the parts. The "Example only" box reads `52 □ 20 — 145` and says that there is no single right size for a face shape. All SOLAIRE measurements are marked illustrative.

## 8. Asset and licensing notes

- **Photos:** 23 real Unsplash photographs, retrieved 2026-12-10.
  - 1 hero, 1 editorial, 1 finder, 6 style slices and 14 products.
  - Each was downloaded through an imgix crop from `images.unsplash.com` (none from `plus.unsplash.com`) and encoded locally to AVIF and WebP.
  - The per-photo table is in `ASSET_CREDITS.md § solaire`.
- **Licence check:** each final photo page was opened through a web-fetch sub-agent and showed "Free to use under the Unsplash License". No licence text was invented.
- **Brand check:** every candidate was inspected at full size, and these were rejected:

  | Photo | Reason |
  |---|---|
  | `llMiSJhJHBA` | Brand name printed on the temple ("MELLER") |
  | `D1mWPS6EQ2Q` | Script logo on the case box |
  | `W5eNxhvNszM` | Logo pattern |
  | `PmB5Uo9dUk4` | Designer script on the lens |
  | `kv7ycUkl9-8` | Temple logo |
  | `kxR3hh0IRHU` | Lens mark |
  | `DQcu4QOdj5c` | Lens signature |
  | `07GTAHvWUWs` | "OCCO" print |
  | `b5sQPkBDDOE` | Uploaded by an eyewear retailer's brand account |
  | `7L1iaJ5Cxkk` | Frame shape reads as a recognisable designer model |
  | `Ztl9BoA8cQQ` | Photo ID did not resolve |

  Two kept photos (style slice "Oversized" and product SOL 13) show tiny spec text on the inside of a temple. It is illegible at every rendered size and was judged acceptable.
- **Crops:** SOL 02, SOL 04 and SOL 09 were re-cropped to centre because the first crops cut off the frames.
- **Fonts:** DM Serif Display and Inter are SIL Open Font License, bundled from Fontsource. No external font requests are made.
- **Icons and favicon:** original inline SVG.

## 9. Responsive and accessibility notes

- **Widths:** checked by script at 320, 360, 390, 414, 600, 768, 900, 1024, 1280, 1440, 1920 and 2560 px. Page width equals viewport width at every size, and the header fits.
- **Small screens:**
  - Below the small breakpoint, header search moves into the mobile menu.
  - Style slices become a horizontal scroll-snap row.
  - The quick view stacks without overflow at 390 px.
- **Dialogs:** native `<dialog>` with focus trap and restore, plus Escape to close. The scroll lock is ref-counted.
- **Options:**
  - Filters use `aria-pressed`.
  - Finder answers are radio inputs with text labels.
  - Frame and tint swatches are named radios, so colour is never the only cue.
- **Feedback:** a live region announces bag and wishlist changes. Form errors are tied to fields.
- **Headline:** the h1's two lines keep a space between them, so the accessible name reads "See the World Differently."

## 10. QA log

- [x] `pnpm --filter @devengine/solaire lint` / `typecheck` / Pages `build` pass (2026-12-10).
- [x] Pages build previewed under `/devEngine-landing-pages-house/solaire/`.
  - All images, fonts and the OG image load.
  - Hero image and font preloads are present in `dist/index.html`.
- [x] Playwright smoke script (system Chrome), **60/60 passing**:
  - SEO title, description and OG.
  - 14 cards; no UV or AI claim text.
  - Filters and sort.
  - Quick-view configuration carried into the bag; edit from the bag; quantity and subtotal.
  - Checkout validation and the exact demo message; no card fields; bag cleared after the order.
  - Wishlist persistence and remove.
  - Search, including the empty state.
  - Escape closes overlays.
  - Deterministic finder and restart; fit guide.
  - Newsletter; contact; licence notice.
  - All images loaded; 320 px layout; mobile menu; mobile quick view.
  - Reduced motion arms nothing.
  - Zero console errors and zero external requests.
- [x] Width sweep 320–2560 px: no horizontal overflow.
- [x] Screenshots reviewed at desktop and mobile, including the hero, slices, grid, editorial, finder, fit diagram, quick view, drawers and checkout.
- [ ] Lighthouse: not run.
- [ ] Manual screen-reader pass: not done. Semantics were checked only through the script's role and name queries.

## 11. Limitations

- Visual and motion study of the nine references was text-only. Uiverse was blocked (403) and the Nicely Done library sat behind a login.
- No Lighthouse measurement was taken.
- No trademark or name search was run for "SOLAIRE". It is a French word (meaning "solar"), so a search is needed before any commercial use of the name.
- Prices, measurements, materials, colours and tints are sample data. No lens performance is specified.
- Photos represent a frame style, not the exact sample product.
