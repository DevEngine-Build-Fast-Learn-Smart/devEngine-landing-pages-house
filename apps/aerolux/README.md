# AEROLUX

DevEngine landing page **#005** (`@devengine/aerolux`). It's a cinematic luxury travel and hospitality website for a fictional brand. It has six destinations and six **conceptual** properties, with working local search, filters, sorting, property detail panels, preference-based discovery and an honest reservation-inquiry demonstration.

- **Research & art direction:** [docs/research/aerolux.md](../../docs/research/aerolux.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Preview URL (after deployment):** `https://<OWNER>.github.io/dev-engine-landing-pages/aerolux/`

## Brand & visual direction

- **Tagline:** *Beyond the Ordinary. Into the Extraordinary.* Supporting line: "A world of extraordinary stays, remarkable destinations, and unforgettable experiences."
- **Concept: "the horizon line".** The wordmark's O is a half-sun resting on a line. Section markers carry a short gold rule, destinations are indexed 01–06 with regional coordinates, and topographic contours texture the ocean bands.
- **Type:**
  - **Fraunces Variable:** optical size and weight; light weights, with italic for warmth.
  - **Geist Variable:** interface, metadata and prices.
  - **Licence:** both SIL OFL 1.1, self-hosted.
- **Colour:** ivory `#F5F2EA`, sand `#E8DFD0`, stone `#C7BBA9`, deep ocean `#142E35`, teal `#193B42`, charcoal `#242522`, with gold, terracotta and sage as sparing accents. Text uses contrast-checked variants (see `src/styles/index.css`).

The page runs through these sections:
1. announcement bar
2. navigation, with a destinations mega-menu, search dialog and mobile overlay
3. cinematic hero, with an art-directed image and the "Plan your escape" bar
4. introduction
5. destination discovery
6. curated stays: search, filters and sort
7. featured property (Azure Cay)
8. property detail panel
9. signature experiences
10. "A journey, personally curated" (preference matching)
11. Why AEROLUX
12. destination chapters
13. journal (reader dialog)
14. illustrative travel notes
15. reservation inquiry
16. newsletter
17. final CTA
18. footer with the DevEngine licence notice

## Technology

Vite 8, React 19, TypeScript and Tailwind CSS 4. No animation, UI or state library: motion uses CSS plus IntersectionObserver and a small rAF parallax hook, and state lives in one `useReducer` store.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/aerolux dev        # http://localhost:5173/
pnpm --filter @devengine/aerolux lint
pnpm --filter @devengine/aerolux typecheck
pnpm --filter @devengine/aerolux build      # → apps/aerolux/dist (base "/")
pnpm build:pages                             # all apps with Pages base paths → dist-site/
pnpm preview:pages                           # http://localhost:4173/dev-engine-landing-pages/aerolux/
```

Images: `bash apps/aerolux/scripts/build-images.sh` downloads the licensed photographs and generates AVIF and WebP renditions in `public/images/`. It needs macOS `sips`, `cwebp` and `avifenc`.

## Structure

```text
src/
  App.tsx · main.tsx           store provider, reveal hook, deep links (#section, #stay/<id>)
  state/store.tsx              useReducer: stay filters, open property/story, overlays, inquiry pre-fill
  lib/
    catalog.ts                 pure search, filters, sort, price bands, preference scoring
    actions.ts                 requestStay() and exploreDestination()
    dates.ts · scroll.ts · style.ts · asset.ts
  data/                        destinations.ts · properties.ts · experiences.ts · stories.ts · images.ts · site.ts
  components/
    navigation/                AnnouncementBar, Header (mega-menu), SearchDialog, MobileMenu
    properties/                StayCard, PropertyPanel (gallery + detail)
    layout/                    Footer, LicenceNotice, BackToTop
    ui/                        Modal (<dialog>), Picture (AVIF/WebP), Icons, Brand (wordmark, contours)
  sections/                    Hero · Intro · Destinations · Stays · FeaturedProperty · Experiences · Concierge ·
                               WhyAerolux · Chapters · Journal · TravelNotes · Inquiry · Newsletter · FinalCta
```

## Data model

- **`Destination`:** id, index, name, country, region, coordinates, environment, theme, introduction, image, propertyId.
- **`Property`:**
  - **Identity:** id, name, destinationId, country, region, category, status ("Conceptual property").
  - **Tags used by filtering:** `types[]`, `experiences[]`, `styles[]`, environment.
  - **Description:** short and long descriptions, accommodation, rooms, architecture.
  - **Stay details:** maxGuests, `priceFrom` (illustrative USD), check-in/out samples.
  - **Media & lists:** three images with captions, amenities, highlights.
- **`Experience`:** id, index, title, description, detail, destinations, image.
- **Stories:** `chapters`, `journal` (category, title, description, readTime, cover, body), `travelNotes` (anonymous, illustrative) and `principles`.

## Search, filters and sorting

- **Search:** matches property name, destination, country, region and category, ignoring case and accents, with multi-word AND.
- **Filters:** destination, property type (Private Islands, Beachfront Escapes, Mountain Retreats, Boutique Stays, Wellness Retreats), experience type and an illustrative price band. They combine with AND.
- **Counts & controls:** per-type counts reflect the other active filters. A result count, "Clear all" and an empty state with reset are provided. Phones get the filters in a bottom sheet.
- **Sort:** Featured, Price low to high, Price high to low, Name A–Z.
- **Cross-section controls:** selecting a destination (discovery panel, mega-menu, chapters, footer) or an experience ("Explore stays for this") sets the same shared filters.

## Reservation inquiry (static demonstration)

- **Fields:** destination, preferred property (filtered by destination), check-in and check-out (native date inputs that work on touch devices), adults (1–8), children (0–6), rooms (1–4), travel preferences, email and message.
- **Validation:**
  - Required fields must be filled; dates can't be in the past, and check-out must be after check-in.
  - Each room needs an adult.
  - Guests can't exceed rooms × the property's capacity.
  - Errors are announced and linked with `aria-describedby`, and focus moves to the first invalid field.
- **Pre-fill:** the hero "Plan your escape" bar and every property's "Request this stay" pre-fill the form.
- **On submit:** a summary appears that states plainly that **no reservation was created, no availability was checked and nothing was transmitted**. "Copy summary" copies it to the clipboard. An email draft button appears **only** if `site.inquiryEmail` is set to a real address. It's empty on purpose.
- **Never shown:** booking references, confirmations, payments, accounts or live availability.

## Static hosting limitations

GitHub Pages serves static files only. Rates are illustrative samples, the properties are conceptual, the newsletter stores nothing, and deep links use the URL hash (`#stays`, `#stay/kiso-house`), so a refresh works under the nested base path.

## Responsive behaviour

The layout was designed and tested from 320 px to 2560 px, including landscape phones:
- **Phones:** a portrait hero, a destination tab strip, a filter sheet, a swipeable experience strip and a stacked inquiry.
- **Tablets:** two-column grids and a two-row booking bar.
- **Desktop:** the mega-menu, the index-plus-panel destination layout, a varied three-column stays grid and a sticky inquiry summary.
- **Ultra-wide:** content is capped (92rem; images 120rem).

## Base path

`vite.config.ts` resolves `/<repo>/aerolux/` when `GITHUB_PAGES=true`. It preloads the art-directed hero (portrait below 768 px, landscape above), and injects absolute canonical/OG tags when the public URL is known. All public files are referenced through `asset()`.

## Assets & credits

All photographs come from Unsplash, used under its licence, with each page's licence wording checked; the full list is in [ASSET_CREDITS.md](../../ASSET_CREDITS.md#aerolux). The wordmark, horizon mark, contour motif, icons, favicon and OG image are original. The fonts are under the OFL. The licence notice links to the official DevEngine purchase page (`site.legal.purchaseUrl`) and contact page (`site.legal.contactUrl`). **Configure** `site.inquiryEmail` and `site.socials` in `src/data/site.ts` with real values before publishing; none were invented.
