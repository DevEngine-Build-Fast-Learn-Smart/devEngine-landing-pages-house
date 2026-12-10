# SOLAIRE — See the World Differently.

Design **#020** in the DevEngine landing-page collection. SOLAIRE is a fictional contemporary-eyewear store built as a compact one-page storefront. All frames, colours, measurements and prices are sample content.

- **Live:** `https://<owner>.github.io/<repo>/solaire/`, built by the central Pages workflow.
- **Research:** [docs/research/solaire.md](../../docs/research/solaire.md)

## Structure

The page has six principal sections. Every other interaction happens in overlays.

| # | Section | Anchor | Notes |
|---|---|---|---|
| 1 | Hero | — | "THE NEW PERSPECTIVE" label, "See the World Differently." headline, "Collection 2026" meta |
| 2 | Shop by style | `#styles` | Six tall photo slices (Aviator, Rectangle, Round, Cat-Eye, Oversized, Minimal). Each one filters the collection and scrolls to it |
| 3 | Collection | `#collection` | "Find Your Frame."; SOL 01–14; style filters, sort (featured / price ↑ / price ↓ / newest) |
| 4 | Editorial | `#story` | "A Different Point of View."; caption "SOLAIRE Editorial — 2026" |
| 5 | Frame finder | `#finder` | "Your Style. Your Perspective."; three questions, plus a fit guide |
| 6 | Newsletter + footer | — | "Stay in the Sun."; FAQ, contact, demo social links, DevEngine licence notice |

The overlays are:
- Quick view
- Search
- Wishlist
- Bag
- Checkout
- Mobile menu

## Brand

| Element | Choice |
|---|---|
| Palette | Warm Ivory `#F8F6F0`, Natural White `#FFFDF9`, Deep Black `#171717`, Soft Charcoal `#343331`, Sand Beige `#E9E1D5`, Soft Grey `#E5E2DC`, Warm Taupe `#A79B8A`. Champagne Gold `#C5A879` and Muted Bronze `#8F7456` are used sparingly |
| Display type | DM Serif Display, regular and italic (Fontsource) |
| Interface and body type | Inter Variable (Fontsource) |
| Wordmark | "SOLAIRE" with a gold "A", plus a half-sun-over-horizon mark (`components/Icon.tsx`) |
| Motif | "Solar horizon / lens aperture": the hero opens like an iris, the editorial photo opens as a circle, and the finder photo sits in a round lens with a gold ring |
| Shapes | Squared 2 px corners, letter-spaced uppercase buttons, square product cards on sand |

## Catalogue and data model

All data lives in `src/data/catalog.ts`. There are 14 frames, SOL 01 to SOL 14, across six styles.

Each product has:

- **`code`, `model`, `style`, `material`**, plus `description` and `price` (BDT).
- **`frames[]`**: frame colours, each a swatch with a name, hex value and finish `family` (Black, Gold, Silver, Tortoise, Transparent or Neutral).
- **`tints[]`**: lens tints. These are colour names only; no lens-performance properties are stated.
- **`looks[]`**: one or more of Minimal, Classic, Bold or Contemporary. These are used by the finder.
- **`measure`**: lens, bridge, temple and lens height in mm. The values are illustrative and are labelled as such in the UI.
- **`badge`** is optional and used sparingly: BESTSELLER (SOL 01), NEW ARRIVAL (SOL 09, SOL 13) and SIGNATURE (SOL 14). `newRank` drives the "Newest" sort.

Pure helpers handle display text and validation: `formatBDT`, `describe`, `descriptor`, `measureLabel` (e.g. `52 □ 20 — 145`), `defaultConfig`, `normalise` and `isValidConfig`.

A bag line is keyed by `id | frame | tint`. Identical configurations merge, and **Edit** in the bag reopens the quick view with that configuration. Prices are always read from the catalogue.

## Frame finder

The logic is in `src/lib/finder.ts`. It is deterministic and does not use AI.

1. **Questions:** silhouette (six styles), finish (the six families) and look (the four looks). Each is optional, but at least one answer is needed.
2. **Score:**
   - +3 if the frame's style matches.
   - +2 if the frame comes in the chosen finish. The result then presets that frame colour.
   - +1 if the look matches.
3. **Result:** the top three frames with a score above 0. Ties keep catalogue order. Each result lists its reasons and has a **View Frame** button, which opens the quick view with the matching frame colour selected. **Start again** clears the answers.

There is no camera, face scan, photo upload or virtual try-on.

The **fit guide** (a `<details>` element) explains lens width, bridge width, temple length and lens height. It includes a labelled diagram and an "Example only" box showing how to read a printed `52 □ 20 — 145`.

## Store features

- **Search** covers code, model, style, material, frame colours and lens tints.
- **Wishlist and bag** are saved to `localStorage` (`solaire:bag:v1`, `solaire:wishlist:v1`). Stored lines are validated against the catalogue.
- **Quick view** has frame colour and lens tint swatches, a live colour-preview glyph, illustrative measurements, a quantity stepper, Add to Bag and Save. Escape closes it.
- **Checkout** is a demonstration only:
  - Fields: name, email, contact number and address. There are no payment fields at all.
  - Shipping is an illustrative ৳150 flat fee.
  - "Place Demo Order" shows *"Demo checkout only. No actual order or payment has been processed."* with an `SL-DEMO-…` reference, then clears the bag.
- **Newsletter** validates the email and then says that nothing was stored or sent.
- **Contact** opens the footer FAQ entry "How do I contact SOLAIRE?". It explains that SOLAIRE is a concept with no contact address and points to the DevEngine links in the licence notice. No SOLAIRE contact details are invented.
- **Social links** (Instagram, Pinterest, TikTok) are plain text marked "Demo", not links.

### Claims

The page makes no UV, UV400, polarisation, prescription or medical claims, and shows no "100% UV protection" badge. The quick-view specs and the FAQ say this directly: tints are shown for colour only, and no UV, polarisation, impact or prescription specification is claimed.

## Motion

Motion is CSS only, with no animation library. It follows the conventions in `memory.md`:

- **Hero:** the iris opens on an overlay (the `--ap` mask). The hero photo is painted from the first frame, so LCP is safe. The photo settles in scale, the headline lines rise out of masks, and the horizon rule draws across.
- **Editorial:** the photo frame opens from a small circle into the full image. The section stays observable while it does, as explained under "Gotcha" below.
- **Cards and results:** cards stagger in, and finder results stagger too.
- **Overlays:** dialogs pop in, drawers slide, and quick-view images open with an iris.
- **Small details:** a heart pulse on save, a count bump in the header, and a stamp on the demo-order confirmation.
- **Scroll:** one scroll-linked drift on the editorial photo, only where `animation-timeline: view()` is supported.

`prefers-reduced-motion: reduce` turns all of it off, and nothing is armed or hidden.

**Gotcha:** never put a `clip-path: circle(0%)` on the element that the IntersectionObserver watches. Chrome then reports it as not intersecting and the lazy image never loads. The observer watches the section, and the clip goes on the child.

## Photography

There are 23 real Unsplash photos, all listed in `scripts/build-images.sh` and recorded in `ASSET_CREDITS.md`. Each photo page was checked and showed "Free to use under the Unsplash License". Every frame was inspected at full size, and photos showing brand names or logos were rejected (see research §8). Photos show a style of frame, not the exact sample product.

To regenerate the images, run:

```bash
bash apps/solaire/scripts/build-images.sh
```

This needs `cwebp`, `avifenc` and macOS `sips`. It writes AVIF and WebP to `public/images/` and creates `public/og-image.jpg`.

## Develop

```bash
pnpm --filter @devengine/solaire dev
pnpm --filter @devengine/solaire lint
pnpm --filter @devengine/solaire typecheck
GITHUB_PAGES=true GITHUB_REPOSITORY=<owner>/<repo> pnpm --filter @devengine/solaire build
```

To preview the Pages build, run `vite preview` with the same environment variables. Otherwise assets 404 under the base path.

## Limitations

- Prices, measurements, colours, tints and materials are sample data.
- No lens properties are specified, by design.
- No Lighthouse measurement has been taken.
- No trademark search has been run on the name "SOLAIRE".
