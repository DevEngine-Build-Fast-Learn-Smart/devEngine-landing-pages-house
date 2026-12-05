# MONOGRAPH

DevEngine landing page **#004** (`@devengine/monograph`). It's a typography-led website for a fictional independent creative studio, with a filterable work archive, case studies, capabilities, interactive type experiments and an inquiry form.

- **Research & art direction:** [docs/research/monograph.md](../../docs/research/monograph.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Preview URL (after deployment):** `https://<OWNER>.github.io/dev-engine-landing-pages/monograph/`

## Brand & design

- **Tagline:** *Ideas, Made Unmistakable.* Supporting line: "A creative practice for brands, experiences, and everything in between."
- **Concept:** a studio monograph or specimen book, with paper, ink, an index system, folios and figure captions.
- **Type:**
  - **Archivo Variable:** width 62–125 and weight 100–900.
  - **Instrument Serif:** italic asides.
  - **IBM Plex Mono:** index and metadata.
- **Colour:** paper `#F1EFE8` and ink `#171717`, with a cobalt `#304CFF` signature and a rare signal orange `#F05A3A`.
- **Motifs:** a cobalt "plate" reveal, a registration-mark cursor (fine pointers only), a width-axis wordmark animation and a rotating tagline seal.

The page runs through these sections:
1. index bar
2. navigation (and mobile index overlay)
3. typographic hero
4. manifesto
5. work archive (filters with counts, grid/index views)
6. featured KINFIELD case study
7. full case-study dialog for every project
8. capabilities
9. scroll-aware process
10. visual-systems specimen board
11. motion & digital experiments (type tuner, poster generator)
12. studio
13. journal (reader dialog)
14. inquiry form
15. footer with the DevEngine licence notice

**Fictional studio.** The five projects (Kinfield, Open Form, Signal Earth, Still House, Afterimage) are fictional concept work, labelled "Concept project", "Self-initiated study" or "Independent visual exploration". There are no real clients, awards, metrics, staff or addresses. The inquiry form only drafts an email in the visitor's own mail app; nothing is sent from the page.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/monograph dev        # http://localhost:5173/
pnpm --filter @devengine/monograph lint
pnpm --filter @devengine/monograph typecheck
pnpm --filter @devengine/monograph build      # → apps/monograph/dist (base "/")
pnpm build:pages                               # all apps with Pages base paths → dist-site/
pnpm preview:pages                             # http://localhost:4173/dev-engine-landing-pages/monograph/
```

Images: `bash apps/monograph/scripts/build-images.sh` re-downloads the six licensed photos and regenerates AVIF/WebP renditions in `public/images/`. It needs `sips`, `cwebp` and `avifenc`.

## Structure

```text
src/
  App.tsx · main.tsx           case-study / article dialog state, reveal + hash scroll
  data/                        site.ts · projects.ts (5 fictional studies) · content.ts (principles, services, process, journal) · images.ts
  components/
    art/ProjectArt.tsx         original SVG identity art per project (cover + detail variants)
    navigation/                Header (active section), MobileMenu (<dialog>)
    layout/                    Footer, LicenceNotice (mandatory DevEngine wording)
    ui/                        Modal (<dialog>), Picture (AVIF/WebP), RegCursor
    CaseStudyDialog.tsx · ArticleDialog.tsx
  sections/                    Hero · Manifesto · WorkArchive · FeaturedCase · Capabilities · Process ·
                               VisualSystems · Experiments · About · Journal · Inquiry
  hooks/ · lib/                useReveal, useActiveSection (first/last), useScrolledPast, scroll helpers
```

## Configuration

- **Contact:** `site.contactEmail` in `src/data/site.ts` is a placeholder on the reserved `.example` domain. Replace it before publishing.
- **Socials:** links with an empty `href` are not rendered.
- **Licensing links:** `site.legal.purchaseUrl` (https://www.devenginehq.com/landing-page-designs) links "DevEngine" in the licence notice, and `site.legal.contactUrl` (https://www.devenginehq.com/home#contact) links "the DevEngine team".

## Assets & credits

All project artwork, specimens, the monogram, the favicon and the OG image are original. Fonts are SIL OFL 1.1 (Fontsource). Six photographs (Unsplash/Pexels) are used as captioned mood references; see [ASSET_CREDITS.md](../../ASSET_CREDITS.md#monograph).
