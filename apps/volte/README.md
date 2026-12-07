# VOLTÉ

DevEngine landing page **#011** (`@devengine/volte`). A premium consumer-electronics store concept for a **fictional** brand. It has a working 24-product catalogue, a product finder, product pages, three-way comparison, saved items, a bag and a demonstration checkout. Every product is drawn as an original SVG illustration.

> VOLTÉ is a fictional consumer-electronics store concept created for demonstration purposes. All products, prices, ratings, reviews, availability, delivery options and promotions are illustrative. No purchase, payment, order or shipment can be made.

- **Research & art direction:** [docs/research/volte.md](../../docs/research/volte.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Live preview:** [devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/volte/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/volte/) (after the next deployment)

## Brand & visual direction

- **Tagline:** *Technology, beautifully connected.*
- **Concept: "editorial electronics atelier".** An obsidian hero and campaign, bright paper catalogue space, one cobalt and one lime accent, and soft per-category tone stages behind original device illustrations.
- **Palette** (`src/styles/index.css`):
  - Grounds: paper `#F6F7F9`, white; dark surfaces ink `#0D1016` / `#161B26`.
  - Accents: cobalt `#2864FF` (buttons), cobalt-ink `#1D4EE0` (text links), lime `#C8FF39` (on dark only).
  - Text: muted `#586276` (5.9:1 on paper), muted on dark `#A9B3C6`; error `#B42318`, success `#18724B`.
  - Category tones: mobile, computing, audio, wearables, gaming and smart-home pastels.
- **Type:** Space Grotesk Variable (display, 600, −0.04em) and Inter Variable (interface), both SIL OFL 1.1 via Fontsource.
- **Motion:** CSS only: staggered hero lines, floating campaign product, card lifts, dialog and drawer transitions, and a scroll reveal that only arms content below the fold. Under `prefers-reduced-motion: reduce`, everything is visible and static.

## Views (hash routes)

| Route | View |
|---|---|
| `#/` | Home: hero, categories, trending, SONIC MAX campaign, lifestyle tiles, two-step finder, comparison preview, new arrivals, demo promises, newsletter preview, FAQ |
| `#/shop`, `#/category/<slug>`, `#/search/<term>` | Catalogue with search, budget, sort, availability and category filters |
| `#/product/<slug>` | Product page: view gallery (front / angle / detail), finishes, quantity, tabs, related products |
| `#/compare` | Up to three products, differences highlighted, "differences only" toggle |
| `#/wishlist` | Saved products |
| `#/cart` | Bag with quantities and demo codes |
| `#/checkout` | Validated demonstration checkout (no card fields) |
| `#/order-confirmation` | Preview confirmation with a local reference |

Hash routing works on GitHub Pages without server rewrites. In-page anchors such as `#new` do not change the view, and unknown products or categories show a not-found state.

## Architecture & stack

- **Stack:** Vite 8, React 19, TypeScript 6, Tailwind CSS 4 (imported; the design uses its own CSS). No router, UI, animation or state library, and no third-party requests.
- **Dependencies:** `react`, `react-dom`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`.
- **Layout:**
  - `src/data/`: `catalog.ts` (24 products, categories, finishes, lookups), `content.ts` (home copy, budgets, FAQ), `images.ts`, `site.ts`.
  - `src/lib/router.ts`: hash routing (`useRoute`, `link`, `navigate`).
  - `src/lib/shop.tsx`: `ShopProvider`: bag, saved, comparison, demo code, the open dialog and toasts; totals and demo-order helpers.
  - `src/components/`: `DeviceArt` (original SVG product illustrations), `ProductCard`, `Header`, `Footer`, `LicenceNotice`, `Modal` (native `<dialog>`), `Dialogs` (quick view, bag drawer, search), `Icon`, `Picture`, `SectionHead`.
  - `src/views/`: `Home`, `Shop`, `Product`, `Lists` (compare, saved), `Bag` (bag, checkout, confirmation).

## Catalogue

- **24 products**, four in each of Mobile, Computing, Audio, Wearables, Gaming and Smart Home. Each has a family, subcategory, short description, BDT price (some with a previous price), demo rating and review count, finishes, availability, highlights and specifications.
- **Finishes** map to swatch colours (`finishes` in `catalog.ts`). The illustration repaints in the selected finish on cards, product pages, quick view and bag lines.
- All names are fictional. "FOLIO" and "DOME MINI" replaced earlier names that matched real products.

## Product illustrations

`DeviceArt` draws 22 device forms (phone, dock, power bank, laptop, monitor, keyboard, headphones, earbuds, speaker, desk speakers, watch, band, tag, ring, mouse, gaming keyboard, controller, mic, light panel, smart speaker, camera, hub). Each has a finish gradient, an accessible label ("Illustration of VOLTÉ SONIC MAX in Midnight") and three views for the product gallery.

## Local state

- `localStorage`: `volte:cart` (lines keyed by product and finish), `volte:wishlist`, `volte:compare` (max 3). Stored ids are checked against the catalogue on load, so stale or renamed products are dropped.
- `sessionStorage`: `volte:order` holds the preview confirmation reference.
- Demo codes: `VOLTE10` (10% off) and `WELCOME5` (BDT 500 off). Delivery is a flat illustrative BDT 590.

## Accessibility

- Native `<dialog>` for quick view, bag drawer and search: focus is trapped and restored, Escape closes, and the page behind is inert.
- Toggle buttons use `aria-pressed`; header counts are announced ("Bag, 2 items"); toasts use a polite live region.
- Product tabs follow the ARIA tabs pattern with arrow keys. The comparison table is a focusable, labelled scroll region.
- Checkout: an error summary that takes focus and links to each field, `aria-invalid` and `aria-describedby` on fields, and a format check for email, phone and postal code.

## Static demo limitations

- No back end, accounts, payments, stock, delivery or email. The newsletter and checkout are previews, and placing the demo order clears the bag.
- Prices, ratings, reviews, availability and specifications are illustrative.
- Lifestyle tiles use four licensed editorial photos of generic technology scenes. They are labelled as not showing VOLTÉ products.

## Images & licensing

Credits are in [ASSET_CREDITS.md](../../ASSET_CREDITS.md#volte). To regenerate the AVIF + WebP renditions:

```bash
bash apps/volte/scripts/build-images.sh   # needs curl, sips, cwebp, avifenc
```

The generated hero master lives in `scripts/masters/` and is not served. The 1.7 MB PNG ships as a 28 KB AVIF / 36 KB WebP at 1672 px. `vite.config.ts` preloads the hero AVIF and the Space Grotesk face, and injects absolute `og:url` / `og:image` when the public URL is known.

## Install, develop, build, preview

```bash
pnpm install                                 # from the repository root
pnpm --filter @devengine/volte dev           # local dev server
pnpm --filter @devengine/volte lint
pnpm --filter @devengine/volte typecheck
pnpm --filter @devengine/volte build         # production build → apps/volte/dist
pnpm build:pages && pnpm preview:pages       # whole Pages site at /dev-engine-landing-pages/volte/
```

## GitHub Pages base path

The app is served at `/<repository>/volte/`. When `GITHUB_PAGES=true` (as `pnpm build:pages` sets it), `vite.config.ts` derives the base from the repository name and the slug in `design.config.json`. Images resolve through `import.meta.env.BASE_URL`.

## Licence

Original DevEngine design. The standard DevEngine licence notice is rendered in the footer (`src/components/LicenceNotice.tsx`); keep its wording unchanged.
