# VELORA

DevEngine landing page **#003** (`@devengine/velora`). It's a luxury fashion e-commerce storefront for a fictional contemporary house, with a working frontend catalogue, filters, quick view, wishlist and shopping bag.

- **Research & art direction:** [docs/research/velora.md](../../docs/research/velora.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Preview URL (after deployment):** `https://<OWNER>.github.io/dev-engine-landing-pages/velora/`

## Brand & design

- **Tagline:** *The Art of Considered Dressing.*
- **Concept:** a fashion-magazine masthead on paper.
- **Type:** Bodoni Moda (display, optical sizing) and DM Sans.
- **Colour:** paper white and ink black, with ivory editorial bands and an oxblood signature.

The page runs through these sections:
1. announcement bar
2. masthead navigation with mega-menu
3. campaign hero (art-directed per breakpoint)
4. brand introduction
5. shop by category
6. new season
7. collection browsing
8. quick view
9. signature campaign
10. craftsmanship
11. lookbook
12. the VELORA Edit
13. journal
14. philosophy
15. bag and wishlist drawers
16. client care
17. newsletter
18. footer with the DevEngine licence notice

**Fictional house.** All products, prices (illustrative, USD) and editorial content are fictional. There's no inventory, ordering, payment, account or fulfilment system, and the page says so wherever it matters.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/velora dev        # http://localhost:5173/
pnpm --filter @devengine/velora lint
pnpm --filter @devengine/velora typecheck
pnpm --filter @devengine/velora build      # → apps/velora/dist (base "/")
pnpm build:pages                            # all apps with Pages base paths → dist-site/
pnpm preview:pages                          # http://localhost:4173/dev-engine-landing-pages/velora/
```

## Structure

```text
src/
  App.tsx · main.tsx
  state/store.tsx            single reducer + context: bag, wishlist, overlays, filters, toast
  lib/                       catalog.ts (pure filter/sort) · bag.ts (bag maths, sanitising) · money.ts · scroll · style · asset
  data/                      products.ts · collections.ts · content.ts · images.ts · site.ts
  components/
    navigation/              AnnouncementBar · Header (+ mega-menu) · MobileMenu · AccountNotice
    commerce/                ProductCard · WishlistButton · QuickView · BagDrawer · WishlistDrawer · FilterDrawer · Toast
    layout/                  Footer · LicenceNotice · BackToTop
    ui/                      Modal (<dialog>) · Drawer · Picture · Icons
  sections/                  Hero · BrandIntro · Category · NewSeason · Shop · Campaign · Craft · Lookbook · Edit · Journal · Philosophy · ClientCare · Newsletter
public/images/               hero · editorial · lookbook · details · journal · products (AVIF + WebP)
scripts/build-images.sh      re-downloads licensed photos and regenerates renditions
```

## Technology

- **Stack:** Vite 8, React 19, TypeScript 6 (strict), Tailwind CSS 4 with app tokens.
- **State:** `useReducer` + context. There's no state library.
- **Motion:** CSS plus IntersectionObserver, with scroll-driven animations as progressive enhancement. There's no animation library.
- **Runtime dependencies:** `react`, `react-dom`, `@fontsource-variable/bodoni-moda`, `@fontsource-variable/dm-sans`.

## Product catalogue

There are 12 products in [`src/data/products.ts`](./src/data/products.ts). Each has:
- id, name, description and material
- primary category plus all its categories
- price, sizes and colours
- optional unavailable `[colour, size]` pairs
- two images, an optional badge, and details
- `added` (for the Newest sort) and `featured` (for the Featured sort)

Categories: New Arrivals, Ready-to-Wear, Outerwear, Knitwear, Tailoring, Dresses, Bags, Accessories, Footwear. Labels and tiles live in [`src/data/collections.ts`](./src/data/collections.ts).

Product photography shows the first colourway. Selecting another colour shows a note saying so.

## Commerce behaviour

- **Browse.** Category chips, search (name, material and category, accent-insensitive), four sorts, and a filter sheet for size, colour and price. Filters combine. There's a live count, removable chips, "Reset all" and an empty state.
  - Category tiles, the mega-menu, the mobile menu and footer links all set the category and scroll to the shop.
- **Quick view.**
  - Gallery thumbnails switch the image; colour swatches and sizes update the selection.
  - Unavailable combinations are disabled.
  - Adding to the bag needs a size (an error is announced otherwise); one-size items skip that step.
  - Quantity runs 1–9.
- **Bag.** Merges identical lines, and has quantity steppers, remove, and a subtotal calculated from catalogue prices. It's a drawer on desktop and full width on phones.
  - Bag and wishlist persist to `localStorage` (`velora-demo-v1`). On load the data is validated against the catalogue, and unknown products, colours and sizes are dropped.
- **Checkout.** Shows: *"This is a storefront preview. Checkout and payment processing are not connected."* No order or payment confirmation is ever shown.
- **Wishlist.** Heart toggles with a pressed state, a header indicator and a drawer, with a hand-off to quick view for size selection.
- **Account and newsletter.** An honest notice instead of sign-in. The newsletter validates the email, then states that delivery isn't connected and no subscription was created.

## Configuration — `src/data/site.ts`

| Key | Purpose |
|---|---|
| `contactEmail` | Client-care `mailto:`. Defaults to `clientcare@velora.example`, a reserved **non-deliverable** domain; replace it. |
| `currency` | Display currency for `Intl.NumberFormat` (default `USD`) |
| `socials` | Rendered only when `href` is set |
| `legal.*` | Standard DevEngine licence notice. `purchaseUrl` and `contactUrl` point to the official DevEngine purchase and contact pages |

## Static deployment & base path

- **Base path:** `vite.config.ts` uses `/` locally and `/<repo>/velora/` when `GITHUB_PAGES=true`.
- **Build-time tags:** it also injects:
  - absolute `canonical`, `og:url` and `og:image` tags in Actions builds
  - **hero image preloads** with base-correct `imagesrcset`, so the LCP image is requested from the initial HTML
- **Navigation:** there's no router, only anchors and in-page dialogs, and shared hash links (`…/velora/#shop`) work.

## Assets & licences

- **Photography:** 43 photographs from Unsplash and Pexels, with per-photo credits and licences in [ASSET_CREDITS.md](../../ASSET_CREDITS.md). The photos are fine for the public demo; **do not ship them unaltered in a paid download**.
- **Fonts:** Bodoni Moda and DM Sans (OFL).
- **Original work:** the favicon, OG image (a screenshot of this hero), icons and wordmark.

## Quality results (2026-12-05, local Pages preview)

| Check | Result |
|---|---|
| Lint, typecheck, build, `build:pages` | ✅ |
| Viewport sweep | ✅ 21/21 clean (320 → 2560, including landscape phones) |
| Commerce interaction suite | ✅ 67/67, 0 console errors |
| Lighthouse mobile | 99 / 100 / 100 / 100 (LCP 1.6s, CLS 0.001, TBT 10ms) |
| Lighthouse desktop | 100 / 100 / 100 / 100 |

Lighthouse ran against a local server without compression. Re-measure after deployment.

## Known limitations

- **Frontend demo only:** no checkout, payments, accounts, inventory or newsletter delivery.
- **Single colourway photography:** each product is photographed in one colourway only.
- **Weakest image slots:** two product photos (weekender bag) are rustic in tone. Editorial photos show models' faces (no platform model releases).
- **Scroll-driven drift:** only in Chromium and Safari 26+.
- **Placeholder email:** the default contact address is a placeholder `.example` address.
