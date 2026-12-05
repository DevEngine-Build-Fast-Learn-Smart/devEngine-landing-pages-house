# FORMA Atelier

DevEngine landing page **#001** (`@devengine/forma-atelier`). It's an editorial, light-first landing page for a fictional luxury architecture and interior studio, conceived as a bound set of architectural drawings.

- **Research & art direction:** [docs/research/forma-atelier.md](../../docs/research/forma-atelier.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Preview URL (after deployment):** `https://<OWNER>.github.io/dev-engine-landing-pages/forma-atelier/`

## Design

The page runs: navigation → cinematic hero → studio introduction → asymmetric portfolio (4 conceptual projects with detail dialogs) → featured case study (*The Quiet Horizon*) → interactive philosophy index → expertise → scroll-aware process timeline → approach → "working together" (in place of testimonials) → private consultation → footer.

**Fictional content.** The studio, projects, specifications and studio statements are fictional, and are disclosed as such on the page. There are no client names, testimonials, awards or statistics.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/forma-atelier dev        # http://localhost:5173/
pnpm --filter @devengine/forma-atelier lint
pnpm --filter @devengine/forma-atelier typecheck
pnpm --filter @devengine/forma-atelier build      # → apps/forma-atelier/dist (base "/")
pnpm build:pages                                   # all apps with Pages base paths → dist-site/
pnpm preview:pages                                 # http://localhost:4173/dev-engine-landing-pages/forma-atelier/
```

## Technology

| Area | Choice |
|---|---|
| Framework | Vite 8 + React 19 + TypeScript 6 (strict) |
| Styling | Tailwind CSS 4 with app-specific `@theme` tokens, plus scoped component CSS in `src/styles/index.css` |
| Motion | CSS only, with no animation library. CSS scroll-driven animations as progressive enhancement; IntersectionObserver for reveals, active nav and process stages |
| Fonts | Cormorant Garamond Variable and Manrope Variable, self-hosted via Fontsource (OFL) |
| Runtime dependencies | `react`, `react-dom`, two Fontsource packages. Nothing else |

The production JS bundle is about 85 KB gzip.

```text
src/
  App.tsx                 page composition + enquiry prefill state
  main.tsx                fonts, styles, .js class for motion states
  components/
    navigation/           MainNavigation, MobileNavigation (<dialog>), Wordmark
    layout/               Footer, BackToTop, ScrollIndicator
    ui/                   Picture, Modal, SectionLabel, SectionHeading, ProjectCard,
                          ProjectDialog, ServiceCard, ContactForm, Icons
  sections/               HeroSection … ContactSection (one file per section)
  data/                   site.ts (config), images.ts, projects.ts, content.ts
  hooks/                  useReveal, useScrolledPast, useActiveSection, usePrefersReducedMotion
  lib/                    asset (base-path URLs), scroll, mailto, style
public/images/            generated AVIF + WebP renditions (hero, projects, interiors, materials)
scripts/build-images.sh   re-downloads licensed photos and regenerates renditions
```

## Configuration

Edit **`src/data/site.ts`**:

| Key | Purpose |
|---|---|
| `contactEmail` | Where the consultation form and email links go. The default `studio@forma-atelier.example` is a reserved, **non-deliverable** domain, so replace it. |
| `location`, `responseNote` | Shown in the contact section and footer |
| `socials` | Links render only when `href` is set. Empty entries are hidden, never shown as dead links |
| `legal.owner`, `legal.copyrightYear` | DevEngine licence notice and copyright line in the footer |
| `legal.purchaseUrl` / `legal.contactUrl` | Official DevEngine purchase page and contact page, linked from the licence notice. Empty means plain text |

Content lives in `src/data/projects.ts` and `src/data/content.ts`. Images are registered in `src/data/images.ts`.

### Contact form delivery

GitHub Pages is static, so **nothing is sent from the page**. On a valid submit, the form builds a `mailto:` link with a structured subject and body and opens the visitor's email app. The page then shows an honest status line with a direct email fallback. Validation is inline, with an error summary and `aria-invalid`/`aria-describedby` on each field.

To use a form service instead (for example Formspree or a serverless endpoint you host), replace `handleSubmit` in `src/components/ui/ContactForm.tsx` with a `fetch` POST. Show success only after a confirmed response, and never put secret keys in this frontend.

## Base path & GitHub Pages

`vite.config.ts` sets `base`:
- `/` for local development
- `/<repo>/forma-atelier/` when `GITHUB_PAGES=true`

The repo name comes from `GITHUB_REPOSITORY`. All image URLs go through `asset()` (which uses `import.meta.env.BASE_URL`); there are no root-absolute paths.

In a Pages build inside GitHub Actions, the config also injects absolute `canonical`, `og:url`, `og:image` and `twitter:image` tags, using `https://<owner>.github.io/<repo>/forma-atelier/`. Set the `SITE_URL` env var to override this. Locally, those absolute tags are omitted rather than guessed.

The page uses anchors only, with no router. Shared links such as `…/forma-atelier/#contact` scroll to the section after load.

## Responsive behaviour

The page is mobile-first and verified at 21 viewports from 320×568 to 2560×1440, including landscape phones, with no horizontal overflow.
- **Phones:** single column, stacked CTAs, touch-visible project hints, full-screen menu.
- **Tablet:** asymmetric portfolio and 2×2 services.
- **Desktop:** full navigation and sticky philosophy/process columns.
- **Wide screens:** content capped at 92rem, with full-bleed photography.
- **Viewport units:** `svh` and safe-area insets handle mobile browser chrome.

## Images

There are 14 photographs from Unsplash and Pexels. Licences were checked per photo and credits are in [ASSET_CREDITS.md](../../ASSET_CREDITS.md).

Each is served as AVIF and WebP at 640/1024/1600px (2400px for full-bleed), with intrinsic dimensions, `srcset`/`sizes`, lazy-loading below the fold, and `fetchpriority="high"` on the hero. A shared CSS colour grade unifies the set.

To regenerate (macOS, needs `cwebp` and `avifenc`):

```bash
cd apps/forma-atelier && bash scripts/build-images.sh
```

## Quality results (2026-12-05, local Pages preview)

| Check | Result |
|---|---|
| Lint, typecheck, build, `build:pages` | ✅ |
| Viewport sweep | ✅ 21/21 clean: no overflow, console errors or broken images |
| Interaction suite | ✅ 34/34: menu, dialogs, tabs, prefill, form validation, deep links, reduced motion |
| Lighthouse mobile | 100 / 100 / 100 / 100 (Perf / A11y / BP / SEO) |
| Lighthouse desktop | 100 / 100 / 100 / 100 |

Lighthouse ran against the local preview server, which has no compression. Real GitHub Pages scores can differ and should be re-measured after deployment.

## Known limitations

- **Unsupported browsers:** CSS scroll-driven effects (parallax, case-study window widening) only run where `animation-timeline` is supported (Chromium, Safari 26+). Elsewhere the page is static but complete.
- **Contact form:** it depends on the visitor having an email app configured. A direct address is always shown as a fallback.
- **Photo licensing:** the photos are licensed for the demo, but may not be redistributable unmodified in a paid download. See the caveat in ASSET_CREDITS.md.
- **Font subsets in the build:** fonts include all Fontsource subsets in `dist/` (browsers download only the ranges they need).
- **Image rebuild script:** `build-images.sh` is macOS-specific because it uses `sips`.
