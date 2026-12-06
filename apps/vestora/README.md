# VESTORA

DevEngine landing page **#009** (`@devengine/vestora`). A premium real-estate and property-development landing page for a **fictional** brand. It has a working property search with a schematic map, compare and save tools, data-driven floor plans and four inquiry flows that end in a demonstration preview.

> VESTORA is a fictional brand. All residences, developments, prices (one demonstration currency, USD), specifications, floor plans, stages and locations are illustrative concepts, not real listings, offers, valuations or availability. No agency, licence or advisory service is represented.

- **Research & art direction:** [docs/research/vestora.md](../../docs/research/vestora.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Live preview:** [devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/vestora/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/vestora/) (after the next deployment)

## Brand & positioning

- **Tagline:** *Spaces That Shape Tomorrow.*
- **Statement:** *Exceptional properties. Thoughtfully considered living.*
- **Positioning:** a calm, architecture-led property house. It presents a small curated collection of homes to buy and rent, two concept developments, and a seller service, all as one considered collection rather than a listings portal.
- **Markets (illustrative):** Lisbon, Copenhagen, Barcelona and London (Europe); Dubai and Abu Dhabi (Gulf); Singapore and Dhaka (Asia).

## Visual direction

- **Concept: "drawn with care".** Ivory and limestone grounds, a restrained serif display, and an architectural drawing language: plan-mark logo, corner registration marks on frames, blueprint grid fields, a schematic map and real floor plans.
- **Palette:**
  - Grounds: ivory `#F8F7F2`, limestone `#F2F0E9`, paper `#FFFFFF`.
  - Dark: ink `#222522` (text and primary buttons), slate `#344139` (announcement, dark sections).
  - Accents: sage `#A6B0A1`, sage-soft `#E3E7DF`, bronze `#9C8667` (decorative only).
  - Text-safe secondary colours: muted `#5C5F58` (6.1:1 on ivory), bronze-ink `#73603F` (5.6:1), taupe `#C6BAA8` (muted text on dark).
  - Field strokes `#7D8579` (3.4:1); error text `#9B2C1F` on light and `#F0A595` on dark.
- **Type:** Instrument Serif 400 regular and italic (display; `<em>` in headings renders italic) and Manrope Variable (interface), both SIL OFL 1.1 via Fontsource. Prices, areas and references use tabular numerals.

## Sections

1. Announcement bar (dismissible for the page view)
2. Header: Residences / Developments / Locations / Approach / Journal, a search shortcut and **Private Inquiry**. Sticky, with the active section marked; full-screen mobile menu with focus trap.
3. Hero "Spaces That Shape Tomorrow." with a separate mobile photo
4. Hero search (listing type, location, category, budget → results)
5. Curated residences (varied card compositions)
6. New developments (stage timeline, unit types)
7. Discover: search, filters, sort, list/map views
8. Schematic map with region zoom
9. Property detail dialog with gallery and lightbox
10. Floor plans with zoom
11. Shortlist: compare and saved
12. Locations
13. Approach
14. Process
15. Architecture
16. Sell with VESTORA (seller inquiry)
17. Journal with reading dialog
18. FAQ (10 questions)
19. Final CTA
20. Inquiry dialog (viewing, property and development inquiries)
21. Footer: disclosure, DevEngine licence notice, back to top

A shortlist dock appears once anything is saved or compared.

## Architecture & stack

- **Stack:** Vite 8, React 19, TypeScript 6, Tailwind CSS 4. No router, UI, animation or state library.
- **Dependencies:** `react`, `react-dom`, `@fontsource/instrument-serif`, `@fontsource-variable/manrope`.
- **Layout:**
  - `src/data/`: `site.ts`, `properties.ts`, `developments.ts`, `locations.ts`, `categories.ts`, `floorplans.ts`, `journal.ts` and the generated `images.ts`.
  - `src/lib/search.ts`: the pure search engine. `format.ts`, `scroll.ts`, `style.ts` and `asset.ts` hold small helpers.
  - `src/state/store.tsx`: one `useReducer` store (filters, dialogs, saved, compare, live announcements).
  - `src/components/ui/`: Modal (native `<dialog>`), Picture (AVIF/WebP), FloorPlan, InquiryForm, PropertyBits, Icons, Heading.
  - `src/sections/`: `Intro`, `Discover`, `Property`, `Shortlist`, `Places`, `Inquiry` and `Closing`.

## Data models

- **Property** (`src/data/properties.ts`, 11 entries). Fields: id, ref (`VS-101`…), name, slug, type, category, listing type (`sale` / `rent` / `development`), location id, neighbourhood, price, currency (USD), price period, bedrooms, bathrooms, area and unit (m²), outdoor area, floors, main image and gallery, summary, description, features, amenities, view, style, status, floor-plan id, and the `added` and `rank` sort keys.
  - **Buy:** 6 (Solis, Meridian, Alder, Verda, Rowan, Kora).
  - **Rent:** 3 (Atelier, Nørre, Tembusu).
  - **Developments:** 2 (Verdan Heights, Cove Residences).
  - **Disclosure:** each listing type has its own sentence (`disclosure`), shown on cards and in the detail dialog.
- **Development** (`src/data/developments.ts`): stage (Concept → Design Development → Planned → Proposed Completion), unit types (bedrooms, area, "from" price) and expected completion wording that makes no construction or approval claim. `developmentByProperty` links a development to its property entry.
- **Location** (`src/data/locations.ts`): 8 cities, each with country, region and schematic map coordinates (1000×580 viewBox). `regions` holds the view box for each region chip.
- **Floor plan** (`src/data/floorplans.ts`): one plan per property, with rooms as rectangles in metres. The internal room areas add up to each property's stated area.

## Search & filters

- **Filters:** listing mode (Buy / Rent / New Developments), keyword, location, category, budget (steps differ for purchase and monthly rent), bedrooms, bathrooms, area, status, amenities, view and style.
- **Keyword search** matches name, place, neighbourhood, category and features, with accents ignored (so "norre" finds Nørre).
- **Sort:** Featured, Newest, Price low to high, Price high to low, Largest area.
- **Active filters** appear as removable chips; "Clear all" keeps the current mode. Switching mode clears budget bounds that would not make sense in the new mode.
- **Results:** a live count is announced politely, and an empty state offers a reset.
- **Presets:** the hero search, curated "View the full collection", location cards, the footer and the mobile menu all pre-fill the search through the store.
- **Mobile:** the extra filters open in a drawer.
- **Implementation:** `filterProperties`, `sortProperties`, `activeLabels`, `withMode` and `clearFilters` are pure functions.

## Map & list

- **List and Map views** use the same filtered results.
- **The map is schematic, not geographic:** an SVG grid with region ellipses and a dashed route, with no third-party tiles or requests.
- **Markers** are buttons showing the result count per city ("1 property in Lisbon, Portugal"). Selecting one opens a preview card and highlights the linked result; hovering or focusing a result highlights its marker.
- **Zoom:** region chips (All, Europe, Gulf, Asia), zoom in/out and reset. Markers outside the view are removed from the tab order and hidden from assistive technology.

## Compare & saved

- **Compare:** up to **3** properties. A fourth attempt is refused with an announced hint.
  - Desktop shows a side-by-side table; mobile shows stacked cards.
  - A note appears when sale, rent and development entries are mixed, because their prices are not comparable.
  - Compare is held in memory only.
- **Saved:** heart toggles on every card and in the detail dialog. The saved list persists in `localStorage` (`vestora:saved`) and is checked against the catalogue on load, so stale ids are dropped. Saved and compared items can be cleared.
- **Dock:** a dock shows the counts and links to the shortlist.

## Floor plans

- Plans are drawn as SVG from data at 10 units per metre: rooms, wall hatching, labels that fit or rotate, outdoor areas, a scale bar and a north arrow.
- A plan switcher and a zoom dialog are provided. Internal and outdoor areas are calculated, not hard-coded.

## Inquiry flow

- **Four inquiry types:** schedule a viewing, ask about a property, development inquiry (unit-type select) and seller valuation request.
- **Form engine:** forms are declared as field lists. Validation covers required fields, email format, date range (today to one year ahead), number ranges and minimum lengths.
- **Errors:** an error summary links to each invalid field and receives focus. Invalid fields get `aria-invalid` and `aria-describedby`.
- **On success:** a preview of the inquiry is shown with the exact sentence *"Your inquiry preview is ready. This is a demonstration experience; no actual property inquiry or viewing appointment has been submitted."* Focus moves to the preview heading.
- **Nothing is sent.** No mailto, phone or address is shown unless `site.contact.email` is set (it is empty by default).

## Static demo limitations

- No back end, accounts, payments, scheduling, valuation or real availability. Inquiries are previews only.
- Listings, prices, developments, floor plans and journal articles are illustrative.
- The map is schematic. Distances and positions are not geographic.
- Only the saved list persists (localStorage). Filters, compare and dialogs reset on reload.

## Responsive design

- Tested from 320 px to 2560 px plus two landscape phone sizes.
- Mobile gets a separate hero crop, stacked result cards, a filter drawer, stacked compare cards and a full-screen menu.
- Motion uses CSS and an IntersectionObserver. Under `prefers-reduced-motion: reduce`, content appears immediately.

## Images & licensing

53 Unsplash-licence photos (credits in [ASSET_CREDITS.md](../../ASSET_CREDITS.md#vestora)). To regenerate the AVIF + WebP renditions:

```bash
bash apps/vestora/scripts/build-images.sh   # needs sips, cwebp, avifenc
```

`src/data/images.ts` holds the intrinsic sizes, alt text and focal points. `vite.config.ts` preloads the hero image for each crop and the Instrument Serif face. Fonts are SIL OFL 1.1. The logo, icons, map, floor plans, favicon and OG image are original work.

## Install, develop, build, preview

```bash
pnpm install                                   # from the repository root
pnpm --filter @devengine/vestora dev           # local dev server
pnpm --filter @devengine/vestora lint
pnpm --filter @devengine/vestora typecheck
pnpm --filter @devengine/vestora build         # production build → apps/vestora/dist
pnpm build:pages && pnpm preview:pages         # whole Pages site at /dev-engine-landing-pages/vestora/
```

## GitHub Pages base path

The app is served at `/<repository>/vestora/`. `vite.config.ts` takes the base from the shared Pages configuration when `GITHUB_PAGES=true` (as `pnpm build:pages` sets it), and absolute `og:url` / `og:image` values are added at build time. Asset paths go through `src/lib/asset.ts`, so they follow the base.

## Licence

Original DevEngine design. The standard DevEngine licence notice is rendered in the footer (`src/components/layout/LicenceNotice.tsx`); keep its wording unchanged.
