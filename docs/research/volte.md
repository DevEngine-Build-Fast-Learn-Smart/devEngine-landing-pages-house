# VOLTÉ — research & art direction

> Slug: `volte` · App: [apps/volte](../../apps/volte/) · Status: implemented
> Research performed 2026-12-06. Observations below are product-design principles only; no source code, layout, branding, copy, or product photography was copied.

## Brief

- **Category:** premium consumer-electronics ecommerce concept.
- **Audience:** people in Bangladesh who want a clear, curated way to explore connected technology.
- **User problem:** dense electronics catalogues make it hard to discover, compare, and confidently shortlist devices.
- **Primary conversion:** add a sample product to a local demo cart.
- **Secondary actions:** search, filter, save, compare, quick-view, and complete a clearly labelled demo checkout.
- **Brand:** composed, precise, optimistic, editorial.
- **Content integrity:** all VOLTÉ products, prices in BDT, availability, ratings, reviews, promotions, and delivery statements are fictional/sample content. No payment or customer data is processed.

## Reference sweep

| Reference | Access | Relevant observation | Original implementation decision |
|---|---|---|---|
| [Apple Store](https://www.apple.com/store) | Accessed | Product families, quick category paths, and product-led storytelling keep a large catalogue legible. | Six-category discovery grid and compact family labels; no Apple visual/copy treatment. |
| [Samsung](https://www.samsung.com/) | Accessed | Search and broad product navigation are useful alongside campaign-led presentation. | Persistent search overlay plus catalog filtering and a dark campaign interrupt. |
| [Sony](https://www.sony.com/) | Accessed corporate portal | The routed page was not a useful consumer-shop pattern. | Not used as a visual source. |
| [Bose](https://www.bose.com/) | Verification / JavaScript-disabled response | Content was not available for reliable inspection. | Not used. |
| [B&H](https://www.bhphotovideo.com/) | Accessed | Deep taxonomy and expertise/service context support complex purchase research. | Category labels, grouped product attributes, and clear demo disclosure. |
| [Best Buy](https://www.bestbuy.com/) | Accessed | Broad category coverage and utility navigation help shoppers recover their place. | Direct category links, saved items, comparison, cart, and mobile navigation. |
| [Nothing](https://nothing.tech/) | Accessed | Sparse device-campaign compositions can give technical products emotional room. | Original obsidian-and-cobalt composition and product-illustration system. |
| [Baymard: Electronics](https://baymard.com/research/electronics-and-office) | Accessed | Electronics shoppers benefit from scannable specifications and compatibility detail. | Product specifications, in-the-box, delivery-demo tabs, and comparison rows. |
| [Baymard: PDP UX](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux) | Accessed | Product pages carry much of the decision work in ecommerce. | Detail view keeps price, variant, availability, cart and save/compare controls together. |
| [Baymard: PLP UX](https://baymard.com/blog/product-listing-page-plp-ux) | Accessed | Filtering, sorting, thumbnails and fast comparison help catalogue scanning. | Filter chips, search, sorting, availability filter, product cards and compare tray. |
| [21st.dev](https://21st.dev/) | Accessed | The catalogue groups interface ideas such as cards, navigation and motion. | Only the general idea of confident component boundaries was retained; no components/code copied. |
| [Uilora / UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | Accessed | Clear positioning and a concise initial promise help users orient. | Hero uses an original product promise and direct collection CTA. |
| [Uilora templates](https://www.uilora.com/get-started/web/templates) | Accessed | Commerce page anatomy includes hero, cards, filters and detail panels. | Original information architecture implemented from scratch in React. |
| [ForgeGUI](https://forgegui.com/create) | Accessed | Marketing page; no commerce pattern adopted. | Not used. |
| [Uiverse](https://uiverse.io/) | Accessed | Community-source marketplace. | No snippet/code used because individual licensing was not evaluated. |
| [SceneAI](https://sceneai.art/) | Accessed | Prompt index visible; prompts/assets gated. | Not used. |
| [Kexsio](https://kexsio.com/websites) | Accessed | Broad site-category index includes commerce examples. | No template, preview, or code copied. |
| [Design Spells](https://designspells.com/) | Accessed | Interaction titles emphasize responsive feedback. | Local hover/state feedback only; no copied work. |
| [Nicelydone](https://nicelydone.club/library/screens) | Redirected to sign-in | Library screens unavailable. | Not used. |

## Original art direction

- **Concept:** an editorial electronics atelier where a near-black gallery background and calm white catalogue space make selection feel considered rather than frantic.
- **Typography:** Space Grotesk Variable for expressive display scale and Inter Variable for UI/readability, self-hosted through Fontsource under OFL.
- **Palette:** Obsidian `#0d1016`, paper `#f7f8fa`, cobalt `#2864ff`, lime `#c8ff39`, and cool neutral rules.
- **Layout:** 1240px maximum shell, large breathing room, responsive 6/3/2 category and 4/3/2 product grids.
- **Visual motif:** CSS-drawn abstract device silhouettes inside neutral product stages; not depictions of commercial products.
- **Hero imagery:** original built-in image-generation output, composed for this project with fictional unbranded forms and no text/logo/watermark. A separate reviewed editorial photo system gives lifestyle sections material presence without presenting stock devices as VOLTÉ products.
- **Distinctness:** VOLTÉ uses its own generated image, custom catalog/content model, original copy, cobalt/lime palette, and hash-routed React interface.

## Page structure and behavior

| View / section | Purpose |
|---|---|
| Home | Hero, six categories, audio campaign, trending/new arrivals, lifestyle links, finder, compare promotion, newsletter and FAQ. |
| Shop / category / search | Actual catalog filtering, clear filters, sort options, sample-availability filter, no-results reset. |
| Product detail | Variant, quantity, local cart, save, compare, tabs, sample specs and disclosures. |
| Compare | Up to three products, removable columns, add-to-cart controls, and differences-only mode. |
| Saved / cart | Browser-local persistence and editable quantities; `VOLTE10` and `WELCOME5` are demo-only codes. |
| Checkout / confirmation | Required contact/shipping fields, no card collection, generated demo reference, and explicit non-transactional message. |

Routes use hash navigation (`#/shop`, `#/category/:slug`, `#/product/:slug`, etc.) so GitHub Pages static hosting never needs server rewrites.

## Accessibility and responsive plan

- CSS hover transitions are brief; navigation, buttons and form controls retain native keyboard behavior.
- Dialog overlays have explicit close controls and close when the backdrop is clicked.
- A skip link, semantic labels, responsive grids, selected states, `aria-pressed`, dialog semantics and announced toasts are included.
- At 850px navigation becomes a mobile menu and primary layouts stack. At 600px products display in two columns and all forms/summaries become one column.

## Asset and license record

| Asset | Source | License / attribution | Usage |
|---|---|---|---|
| `public/images/hero/devices-*` (master `scripts/masters/volte-hero.png`) | Original asset generated with the built-in image-generation tool for DevEngine | Original DevEngine concept asset | Home hero |
| `public/images/hero/studio-*`, `public/images/collections/{desk,play,watch}-*` | Four reviewed Pexels Free License photographs; creators and pages in `ASSET_CREDITS.md` | Pexels Free License; editorial atmosphere only | Lifestyle tiles, labelled as not VOLTÉ products |
| Product illustrations | Original SVG in `src/components/DeviceArt.tsx` | Original DevEngine code | Every product surface |
| Text, catalogue data and interface code | Original for VOLTÉ | Original DevEngine code/content | All views |

No retailer product photos, logos, snippets or downloaded templates are used.

## QA log

- [x] 24 fictional products, four per required category, entered in a centralized catalog.
- [x] Functional filter, sort, search, cart, saved, comparison and demo checkout flows.
- [x] Sample/disclosure language appears with commercial-looking content and checkout.
- [x] Asset provenance recorded locally and in repository asset credits.
- [x] Lint, TypeScript, production build, and a Pages-base build (`/dev-engine-landing-pages/volte/`) pass locally.
- [x] Local browser capture checked at 1440px and 390px after the photographic/motion redesign; hero, campaign, collection surfaces and responsive CTA/grid rules were iterated from those captures.
- [x] **Polish pass (2026-12-06):** modular rebuild; original SVG product illustrations replace CSS glyphs; reduced-motion blank-page bug fixed; standard licence notice restored; trademark-adjacent names renamed (FOLIO, DOME MINI); hero converted to AVIF/WebP.
- [x] Interactions plus axe 54/54 (0 violations); 20-viewport sweep clean; Lighthouse 100 in all categories on mobile and desktop.
