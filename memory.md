# DevEngine Landing Pages — Persistent Agent Memory

> **Read this file at the beginning of every task in this repository.** Treat it as the durable project brief and engineering contract. If a new user instruction conflicts with this file, follow the user's latest explicit instruction, explain any consequential architecture change, and update this file only after the change is confirmed.

## 1. Project identity and purpose

- Workspace/repository folder: `dev-engine-landing-pages`.
- Product owner/brand: **DevEngine**.
- This repository is the central source-code library for original, premium, modern, luxury, interactive and occasionally 3D landing-page designs that will be showcased in the DevEngine Landing Page Marketplace.
- A single central repository contains many independently developed landing-page applications. The designs are individual products, not routes inside one giant landing-page application.
- The immediate goal is to establish a maintainable foundation and then add designs one by one. Do not invent or build a batch of finished commercial designs unless the user explicitly asks.
- The reference websites below are design-research inputs, not templates to clone.

## 2. Non-negotiable hosting decision: GitHub Pages first

- The user explicitly selected **GitHub Pages** for the initial deployment stage.
- Do not configure Vercel, Netlify, Cloudflare Pages, Firebase Hosting, custom domains, or another hosting platform unless the user explicitly changes this decision.
- Use GitHub Actions to build and publish the static output to GitHub Pages.
- The repository is expected to be named `dev-engine-landing-pages`. Derive the actual repository name from `GITHUB_REPOSITORY` in CI whenever possible; do not hardcode an account/user name.
- A GitHub repository can have only one GitHub Pages site. Therefore this monorepo should publish one combined static artifact with a separate subdirectory for every landing page. Do not incorrectly promise five independent GitHub Pages deployments from five folders in the same repository.
- Expected project-site URL shape:
  - Catalog/index: `https://<OWNER>.github.io/dev-engine-landing-pages/`
  - Design: `https://<OWNER>.github.io/dev-engine-landing-pages/<slug>/`
  - Example only: `https://<OWNER>.github.io/dev-engine-landing-pages/teamly/`
- All Vite apps must build with the correct repository-and-app base path. Never assume the website is hosted at `/`.
- Use `import.meta.env.BASE_URL` for app-relative assets and links where appropriate. Avoid hardcoded root-relative paths such as `/images/hero.webp` because they break under a project subpath.
- GitHub Pages is static hosting. It can host built HTML, CSS, JavaScript, images, fonts, video and static 3D assets, but it does not run a Next.js server, API routes, server actions, server-side rendering, private backend code or a Node server. Any backend/API requirement must use a separately hosted service and be explicitly approved by the user.
- Do not add real checkout, payment capture, authentication, secret collection, or sensitive user-data forms to GitHub Pages demo pages.

### GitHub Pages policy and repository-visibility warning

- Before enabling Pages, explain the repository visibility implications to the user; never change repository visibility automatically.
- GitHub Free requires a public source repository for Pages. GitHub Pro/Team/Enterprise plans can support Pages from private repositories. A published Pages website is publicly accessible even when the source repository is private on an eligible plan.
- A public repository exposes the source code. This matters because DevEngine intends to sell commercial source-code deliverables. Do not tell the user to make the repository public without clearly explaining this consequence.
- GitHub's Pages policy says Pages is not intended/allowed as free web hosting for an online business, e-commerce site, or a site primarily facilitating commercial transactions or providing commercial SaaS. DevEngine's commercial demo-preview use may need careful policy review. Do not claim that this use is definitely permitted. Keep demos non-transactional and ask the owner to review current GitHub Pages terms before relying on Pages as permanent commercial hosting. If the use is not permitted or grows beyond Pages' intended use, recommend an appropriate static host only after discussing it with the user.
- Observe current official limits and terms before making claims. The documented published-site size limit is 1 GB and the soft bandwidth limit is 100 GB/month; these may change. Optimize media and avoid committing huge binary assets.

## 3. Recommended engineering architecture

### Default stack

- **Package manager:** pnpm workspaces, one root `pnpm-lock.yaml`.
- **Monorepo task orchestration:** Turborepo where it provides clear value for build/lint/typecheck orchestration and caching.
- **Each landing page:** Vite + React + TypeScript, built as a static site.
- **Styling:** Tailwind CSS plus CSS variables and carefully scoped component styles. Use the current stable Tailwind/Vite integration supported by official documentation at implementation time.
- **Animation:** CSS transitions/animations first; use Motion/Framer Motion, GSAP, or another focused library when it materially improves the experience.
- **3D:** Three.js / React Three Fiber only when the visual concept needs it. Load large 3D scenes lazily and provide reduced-motion and low-power fallbacks.
- **Icons:** use a consistent, lightweight icon set. Do not mix random icon libraries without a design reason.
- Keep every app static-export compatible and deployable on GitHub Pages.

### Repository layout target

```text
dev-engine-landing-pages/
├── apps/
│   ├── <design-slug>/             # One independently buildable landing page
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── sections/
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   ├── styles/
│   │   │   └── main.tsx
│   │   ├── public/
│   │   ├── design.config.json     # Marketplace/catalog metadata for this design
│   │   ├── package.json
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── README.md
│   └── README.md
├── packages/
│   ├── eslint-config/             # Optional shared engineering config
│   └── typescript-config/         # Optional shared TS config
├── templates/
│   └── landing-page-starter/      # Copyable starter; not automatically deployed
├── scripts/
│   ├── build-pages.mjs            # Build/assemble all app sites into one artifact
│   └── ...
├── docs/
│   ├── reference-audit.md         # Reference-site review notes
│   └── architecture.md
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy-pages.yml
├── memory.md
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
├── .gitignore
└── README.md
```

- The actual app folders under `apps/` should use stable URL-safe slugs, e.g. `teamly`, `northstar`, `framelio`, `flowstack`, `luxora`. Do not prefix names with numeric ordering unless the user explicitly requests it.
- Every app owns its own `package.json`, source, styles, assets, metadata and README. It can have design-specific dependencies.
- A root workspace lockfile is used. Do not create separate npm `package-lock.json` files inside every app when using pnpm.
- Keep apps visually independent. Share tooling/configuration where useful, but do not force one common visual design system or component library on every commercial design. Design uniqueness is part of the product value.
- `templates/landing-page-starter` is a source template and must not be included in the deployed catalog unless explicitly requested.
- Keep the deploy artifact out of source control (e.g. `dist`, `dist-site`, build caches).

## 4. Deployment pipeline expectations

- Each app builds independently to its own local `dist/` directory.
- A root build/assembly script builds all apps and copies each app's built files into one output artifact:

```text
dist-site/
├── index.html                  # Optional technical preview/catalog index
├── .nojekyll
├── teamly/
│   └── index.html
├── northstar/
│   └── index.html
└── <other-slugs>/
```

- The final Pages artifact contains all apps together. Each app has a distinct URL path, not a separate Pages deployment.
- Build each app with a base URL matching `/<repository-name>/<app-slug>/` for a project site. For local development, use `/`.
- Prefer a single-page landing experience. If client-side routing is genuinely required, configure the router basename and GitHub Pages fallback carefully; do not introduce routing complexity unnecessarily.
- GitHub Actions should:
  1. Check out the repository.
  2. Set up the current supported Node.js and pnpm versions.
  3. Install from the committed lockfile using a frozen install.
  4. Run lint/typecheck/build checks where configured.
  5. Build all deployable apps with the correct Pages base paths.
  6. Assemble `dist-site/` and generate its root catalog/index if used.
  7. Configure Pages, upload the `dist-site/` artifact and deploy it using the official Pages Actions.
- Use the minimum required workflow permissions: `contents: read`, `pages: write`, `id-token: write` for the deployment job.
- Deploy from the chosen production branch (normally `main`) and allow manual `workflow_dispatch` deployments.
- Use current supported official GitHub Actions versions and follow current GitHub documentation. Never copy stale action versions blindly.
- Do not commit generated `dist-site/` files to the source branch; deploy the build artifact through GitHub Actions.
- A catalog/index page may list all deployed designs for internal QA. It is a preview directory, not a duplicate of the main DevEngine marketplace.

## 5. Reference websites and how to use each

For every new landing-page design task, revisit the supplied reference URLs first. Visit each URL when accessible, then inspect the most relevant subpages/components for the specific design category. Record findings in `docs/research/<slug>.md` (or the established research folder). Do not claim to have reviewed a reference if it could not be accessed. Never bypass login walls or paywalls.

### Reference list

1. **21st.dev** — https://21st.dev/
   - Use for React component discovery and implementation patterns: animated heroes, shaders, backgrounds, buttons, cards/grids, navigation, forms, galleries and 3D elements.
   - Explore categories relevant to the current design rather than randomly collecting components.

2. **Uilora launch listing on UIComet** — https://launches.uicomet.com/products/uilora-bc1Uu
   - Use as product-launch/listing inspiration: clear positioning, short value proposition, feature framing, product differentiation and how a UI component product is presented.
   - It is not the main source for website layout patterns.

3. **Uilora web templates** — https://www.uilora.com/get-started/web/templates
   - Use for full landing-page structures and reusable sections: hero sections, complete landing pages, startup pages, SaaS dashboards, agency portfolios, backgrounds, gradients, navigation, footers, forms, cards, bento grids, galleries and media.
   - Use as an architectural/section pattern reference, not as a page to reproduce.

4. **ForgeGUI create** — https://forgegui.com/create
   - Use for prompt-driven asset ideation and visual asset workflows, especially thumbnails, icons, 3D/game-style assets and exported PNG/ZIP/GLB assets.
   - Treat generated or downloaded assets as subject to their own licensing/usage terms. Do not assume commercial rights without checking.

5. **Uiverse** — https://uiverse.io/
   - Use for community UI-element inspiration and small interactions; it offers component examples in HTML/CSS, Tailwind, React and Figma formats.
   - Inspect the individual component's license and attribution requirements before reusing code. Prefer translating the interaction idea into original DevEngine code.

6. **SceneAI** — https://sceneai.art/
   - Use for section/landing-page prompt inspiration, visual directions, animated sections, gradients and backgrounds.
   - Extract abstract visual principles; do not copy proprietary prompts or reproduce a full showcased page.

7. **Kexsio websites** — https://kexsio.com/websites
   - Use for complete website-template inspiration, category taxonomy and reviewing how finished templates are previewed and described. Categories observed include portfolio, agency, e-commerce, food/drink, travel, health, finance/crypto, 3D/interactive, dashboard and architecture.
   - Use category relevance to plan the design; do not clone a listed template.

8. **Design Spells** — https://designspells.com/
   - Use for interaction and motion research: mobile/desktop interactions, easter eggs, skeuomorphic details, buttons, animations, transitions, 3D and memorable micro-interactions.
   - Select only interactions that reinforce the brand and user task; do not add gimmicks everywhere.

9. **Nicelydone screens** — https://nicelydone.club/library/screens
   - Use for real product UI/UX screen patterns and interaction references when publicly accessible.
   - The provided library URL may redirect to sign-in. If access is blocked, record it as inaccessible and do not attempt to bypass authentication. Use publicly available previews or ask the user to provide screenshots if a specific screen is essential.

### Required research workflow for every new design

1. Identify the target business/category, intended audience, main conversion goal and brand personality from the user brief. Do not invent client facts.
2. Visit all nine reference URLs where accessible. Record the date checked, access status, useful observation and relevance. For gated/inaccessible sites, state the limitation honestly.
3. Deep-dive into the most relevant component, template, animation and screen categories for this particular design.
4. Build a small reference matrix: reference → observed principle → how it will be transformed into an original design.
5. Define an original art direction before coding: typography, color palette, layout rhythm, visual motif, image direction, motion language, 3D approach and responsive behavior.
6. Ensure the resulting composition is meaningfully original. Do not create a pixel-perfect clone of any one source or combine copied blocks into a near-copy.
7. Record the research and design decisions in `docs/research/<slug>.md` and link it from the app README.

## 6. Originality, licensing and asset policy

- Inspiration is allowed; copying is not the objective.
- Never copy a reference website's complete layout, identity, copywriting, logo, proprietary imagery, source code, prompt text or distinctive branded artwork.
- Do not scrape assets or bypass restrictions. Use licensed assets, original generated assets, user-provided assets, or reputable assets with compatible commercial licenses.
- Keep an `ASSET_CREDITS.md` or an asset inventory when third-party assets, fonts or component snippets are used.
- Verify font, icon, stock-photo, component and 3D-model licensing before commercial distribution. Store the license/source URL and attribution requirements.
- For Uiverse and other open-source snippets, inspect the license for the specific item/repository; “open source” does not mean “no conditions.”
- Never put credentials, private API keys, paid-service tokens or customer information into the frontend bundle or repository.

## 7. Design quality requirements

Every landing page must have a deliberate, distinctive art direction. Avoid generic AI-generated-template aesthetics.

- Start with a clear visual concept and information hierarchy, not random effects.
- Design the full page: navigation, hero, proof/trust, key benefits, features/process, showcase/product sections, testimonials or social proof only when facts are supplied, pricing/CTA where appropriate, FAQ when useful, and a considered footer.
- Sections should serve the specific audience and conversion goal; do not force every possible section into every design.
- Use strong typography, intentional spacing, consistent grids, carefully composed imagery, responsive layout and polished states.
- Include useful hover/focus/active/loading states, but avoid animation that distracts from comprehension.
- Motion should be purposeful, smooth, performant and accessible. Respect `prefers-reduced-motion`.
- 3D should have a reason, lazy loading, optimized models/textures and a static/mobile fallback. Do not make the first render depend on a huge 3D bundle.
- Ensure keyboard accessibility, semantic HTML, color contrast, focus visibility and usable mobile touch targets.
- Optimize Core Web Vitals: image dimensions, modern formats, lazy loading, font loading, code splitting and minimal unnecessary JavaScript.
- Verify at minimum mobile, tablet and desktop widths. Avoid horizontal overflow.
- Use real, coherent copy. Do not use filler Latin text or fabricated testimonials, customer counts, awards, ratings, sales figures or partner logos.
- Every interactive control must work. Do not leave decorative buttons that do nothing. For demo-only CTAs, use safe, clearly demonstrative behavior rather than fake payment/auth flows.

## 8. App metadata and catalog conventions

Each app should provide a machine-readable `design.config.json` with at least:

```json
{
  "slug": "teamly",
  "title": "Teamly",
  "description": "A concise, truthful description of the design.",
  "category": "SaaS",
  "tags": ["collaboration", "productivity"],
  "technologies": ["Vite", "React", "TypeScript"],
  "status": "preview"
}
```

- Metadata is used to generate the internal GitHub Pages catalog and to make marketplace data entry easier.
- Do not put selling prices, fake ratings, fake reviews or fake sales figures in the design metadata unless the user supplies them.
- The final DevEngine marketplace remains a separate application/system. Landing-page apps do not own customer accounts, purchases, licenses or source delivery.

## 9. Development and quality gates

Before calling a design complete:

- Install dependencies reproducibly using the root lockfile.
- Run lint and TypeScript checks where configured.
- Run a production build for that app.
- Run the Pages build and confirm all assets resolve under `/<repo>/<slug>/`.
- Inspect the result in a browser at mobile, tablet and desktop sizes.
- Check browser console/network errors, broken images, missing fonts, overflow, dead controls and accessibility basics.
- Check that no app's files or assets were accidentally copied into another app.
- Confirm a change in one app does not overwrite the output of another.
- Report test/build results honestly. Do not say a page is deployed unless a successful GitHub Actions deployment and public URL have been verified.

## 10. Working style for the coding agent

- Begin every task by reading `memory.md`, root README and the relevant app README/research notes.
- Follow the per-task checklist in root `CLAUDE.md` (added 2026-12-05 by the owner) for every task, including small ones.
- Inspect the existing workspace and Git status before editing. Preserve existing files and uncommitted user work.
- Never run destructive commands such as `git reset --hard`, broad recursive deletion, force-push or repository visibility changes without explicit user authorization.
- Make the smallest coherent change that satisfies the task; explain meaningful architecture changes.
- Prefer maintainable, typed, accessible code over clever abstractions.
- Avoid adding dependencies without a clear reason. Do not add every animation/3D library to every app.
- Do not ask the user to repeat information already present in this memory or the current task. Make safe assumptions for non-blocking details and document them.
- At the end, summarize files created/changed, commands run, validations passed/failed, remaining manual GitHub settings, and the expected URL pattern.
- Update this memory file when the user confirms a lasting change to the stack, hosting model, repository structure or design workflow.

## 11. Official documentation to verify when implementing

Always check current official documentation before relying on version-specific setup:

- GitHub Pages: https://docs.github.com/en/pages
- GitHub Pages limits and policy: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub Actions publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Vite static deployment: https://vite.dev/guide/static-deploy
- pnpm workspaces: https://pnpm.io/workspaces/
- Turborepo: https://turborepo.dev/docs

## 12. Implemented foundation (set up 2026-12-05)

The foundation exists. Extend it rather than re-creating it. Details are in `docs/architecture.md`.

- **Versions pinned:** Node 26 (`.nvmrc`, engines `>=22.12`), pnpm 12.26.0 (`packageManager`), Turborepo 2.11, Vite 8.4, React 19.3, Tailwind 4.3 (`@tailwindcss/vite`), ESLint 10 flat config.
- **TypeScript is pinned to 6.0.3, not 7.x.** `typescript-eslint` 8.74 only supports TS `<6.1`. Upgrade TS once typescript-eslint supports 7.
- **Workspace globs:** `apps/*`, `packages/*`, `templates/*`. The starter is a workspace member so CI keeps it green. It is never deployed, because `build-pages.mjs` only discovers `apps/*`.
- **Shared packages (tooling only):** `@devengine/typescript-config` (`base.json`, `vite-react.json`, `vite-node.json`) and `@devengine/eslint-config/react`.
- **Scripts:**
  - `pnpm new:app <slug> ["Title"]` scaffolds from the starter and creates `docs/research/<slug>.md` from `docs/research/_TEMPLATE.md`.
  - `pnpm build:pages` builds all apps with `GITHUB_PAGES=true` via turbo, verifies each `dist/index.html` uses `/<repo>/<slug>/`, and assembles `dist-site/` (`index.html` catalog, `catalog.json`, `404.html`, `.nojekyll`).
  - `pnpm preview:pages` serves `dist-site/` under `/<repo>/` locally.
- **Discovery rules:**
  - Folders under `apps/` starting with `_` or `.`, or with no `package.json`, are skipped.
  - A folder with a `package.json` but an invalid config fails the build.
  - The `design.config.json` slug must equal the folder name. The optional numeric `order` sets catalog order.
- **Base path:** each app's `vite.config.ts` reads its slug from `design.config.json`. A `<owner>.github.io` repo gets `/<slug>/`.
- **Workflows:** CI runs lint → typecheck → build → `build:pages` and never deploys. Deploy uses `checkout@v7`, `pnpm/action-setup@v6`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5` (`include-hidden-files: true`) and `deploy-pages@v5`. Versions were verified 2026-12-05.
- **Initial reference audit (2026-12-05, automated fetch):**
  - Uiverse returned HTTP 403.
  - Nicelydone requires sign-in.
  - The other seven were readable, with no JS-rendered content.
  - No per-item licenses were visible anywhere.
- **Git:** the repo was initialized locally on `main`. No remote or GitHub repository has been configured by the agent. The owner decides visibility.

## 13. Landing-page project records

### 001 — FORMA Atelier (built 2026-12-05)

- **Folder:** `apps/forma-atelier` (`@devengine/forma-atelier`). Research is in `docs/research/forma-atelier.md`.
- **Category:** Architecture / Luxury. A fictional studio, disclosed as such on the page.
- **Design direction:** "The drawing set". A light-first editorial page with ivory/cream paper and charcoal bands, Cormorant Garamond + Manrope, numbered sheet labels, hairline datum rules, figure captions and line pictograms. Motion is drawn from architecture: aperture reveals, a window widening to full bleed, datum lines.
- **Sections:** nav + full-screen mobile dialog menu, hero, studio intro, 4-project asymmetric portfolio with detail dialogs, Quiet Horizon case study, philosophy tab index, expertise (2×2), process timeline, approach, "working together" (no testimonials), mailto consultation form, footer.
- **Dependencies:** react, react-dom, @fontsource-variable/cormorant-garamond, @fontsource-variable/manrope. There is no animation library: motion is CSS plus IntersectionObserver, with CSS scroll-driven animations as progressive enhancement.
- **Deployment path:** `/<repo>/forma-atelier/`.
- **Known limitations:**
  - The Unsplash/Pexels photos may not be redistributable unmodified in a paid download; ship placeholders or confirm before selling.
  - The contact form uses mailto only.
  - Scroll-driven effects are Chromium/Safari 26+ only.
  - The default contact email is a non-deliverable `.example` address.
- **Reusable lessons for future designs:**
  - Use playwright-core with the system Chrome (installed in the scratchpad, not the repo) for viewport, interaction and Lighthouse QA.
  - Headless Chrome CLI screenshots can't go below about 500px wide; use Playwright viewports instead.
  - Single-page apps must scroll to `location.hash` after mount.
  - Native `<dialog>` needs `width/height: 100%` to centre content.
  - Avoid hiding content behind animation delays under reduced motion.

### 002 — NEXORA AI (built 2026-12-05)

- **Folder:** `apps/nexora-ai/` (`@devengine/nexora-ai`). Research is in `docs/research/nexora-ai.md`.
- **Category:** AI SaaS. A fictional product, with illustrative data labelled throughout.
- **Visual identity:** "Signal in the dark". A dark graphite UI with electric lime for actions and active states; violet and blue only for AI/data visualisation. Signature: a Canvas 2D neural sphere.
- **Colour system:**

  | Token | Value |
  |---|---|
  | midnight | `#090B10` |
  | deep | `#0D1017` |
  | surface | `#141923` |
  | surface-2 | `#1B2230` |
  | line | `#252C39` |
  | lime | `#C7FF4D` |
  | violet | `#A48AFF` |
  | blue | `#7A9CFF` |
  | fg | `#F5F7FA` |
  | fg-2 | `#C6CBD5` |
  | muted | `#8F98A8` |

  All text pairs are ≥ 5.48:1.
- **Typography:** Space Grotesk (display), Inter (UI), JetBrains Mono (labels). All self-hosted via Fontsource.
- **Sections:** nav, hero, ecosystem, interactive dashboard, agents, workflow, capabilities bento, analytics, how it works, use cases, pricing, FAQ, final CTA, footer.
- **Major interactions:**
  - dashboard: views, search, popovers, period toggle, switches
  - agent constellation with a simulated task console
  - runnable 6-step workflow
  - analytics range/team filters with seeded data
  - pricing toggle, plan selection and comparison
  - FAQ accordion
  - honest "Sign in" notice
- **Dependencies:** react, react-dom, 3 Fontsource fonts. No animation, chart or 3D library.
- **Deployment route:** `/<repo>/nexora-ai/`.
- **Known limitations:**
  - All functionality is simulated.
  - The default `.example` contact email is a placeholder.
  - "Nexora" may be trademarked elsewhere.
  - The sphere starts after idle, by design.
- **Reusable lessons:**
  - Start heavy canvas work in an idle callback to keep mobile TBT low.
  - Anchor decorative glows in rem, not %, to avoid CLS when fonts load.
  - `sr-only` on a `<table>` can overflow at 320px; wrap it in a div instead.
  - `innerText` returns text-transformed (uppercase) text, so make assertions case-insensitive.
  - The initial hash scroll must use `behavior: 'instant'`, because CSS `scroll-behavior: smooth` otherwise animates it.

### 003 — VELORA (built 2026-12-05)

- **Folder:** `apps/velora/` (`@devengine/velora`). Research is in `docs/research/velora.md`.
- **Category:** Luxury Fashion / E-commerce. A fictional contemporary house: ready-to-wear, tailoring, knitwear, leather goods.
- **Positioning:** "The Art of Considered Dressing" — luxury through restraint, material and proportion.
- **Palette:** paper `#FFFFFF`, ivory `#F5F2ED`, sand `#E7E0D5`, stone `#D5D0C8`, ink `#191816`, charcoal `#282622`, oxblood `#71363F` (accent), muted `#66625B`, mist `#BDB6AB`. Text pairs are ≥ 5.4:1.
- **Typography:** Bodoni Moda Variable (display, optical sizing) and DM Sans Variable (UI, tabular prices).
- **Sections:** announcement, masthead + mega-menu, campaign hero (portrait on phones, landscape from 768px), brand intro, shop by category, new season, collection browsing, quick view, campaign, craftsmanship, lookbook, Edit, journal (reading dialog), philosophy, bag/wishlist drawers, client care, newsletter, footer with licence notice.
- **Catalogue:** 12 products in `src/data/products.ts`, with categories, sizes, colours, unavailable pairs, two images, material and details. Taxonomy is in `collections.ts`.
- **Commerce state:** one `useReducer` store (`src/state/store.tsx`) with pure helpers `lib/catalog.ts` (filter/sort) and `lib/bag.ts` (bag maths, sanitising). Bag and wishlist persist to localStorage and are validated against the catalogue on load.
- **Interactions:** category, search, sort and size/colour/price filters; quick view (gallery, colour, size required, unavailable disabled, quantity); bag (merge, steppers, remove, subtotal, honest checkout notice); wishlist; lookbook; honest account and newsletter messages.
- **Dependencies:** react, react-dom, 2 Fontsource fonts. No state, animation or UI library.
- **Path:** `/<repo>/velora/`.
- **Known limitations:**
  - Frontend demo only.
  - Single-colourway photography.
  - Unsplash/Pexels photos must not ship unaltered in a paid download.
  - Model photos have no releases.
  - The campaign1 photo credit needs confirming.
  - The `.example` email is a placeholder.
- **Reusable lessons:**
  - Never hide the LCP image with `clip-path` or opacity in an entrance animation; animate an overlay above it instead.
  - Preload art-directed hero images from `vite.config` with base-correct `imagesrcset`.
  - Decorative wide rows inside an implicit grid column cause 320px overflow; use `grid-cols-1` (`minmax(0, 1fr)`).
  - Hover-opened menus need click-to-open (not toggle) for mouse users.
  - Derive bag counts from catalogue-validated lines, never raw storage.
  - Test helpers: Playwright regex names see CSS-uppercased text, so use the `i` flag. Drawer `<footer>`s also match a bare `footer` selector.

### 004 — MONOGRAPH (built 2026-12-05)

- **Folder:** `apps/monograph/` (`@devengine/monograph`). Research is in `docs/research/monograph.md`.
- **Category:** Creative Agency / Portfolio. A fictional independent creative practice (brand, digital, art direction, motion).
- **Positioning:** "Ideas, Made Unmistakable." — a typography-led studio monograph / specimen book.
- **Palette:**
  - Base: paper `#F1EFE8`, paper-2 `#E8E5DC`, rule `#D6D3CB`, ink `#171717`.
  - Accents: cobalt `#304CFF` (signature), signal `#F05A3A` (graphic only), pale `#E5E9FF`.
  - Text tones: muted `#63625C` (the brief's `#777670` failed AA), dim `#A3A29B` on ink, cobalt-soft `#8DA0FF` on ink.
- **Typography:** Archivo Variable (`standard.css`, so both the wdth 62–125 and wght axes load), Instrument Serif (italic asides) and IBM Plex Mono (index layer).
- **Sections:** index bar, nav plus mobile index dialog, typographic hero, manifesto, work archive (filters with counts, grid/index), featured KINFIELD, case-study dialog (all 5), capabilities accordion, scroll-aware process, visual-systems specimens, experiments (type tuner, seeded poster generator), studio, journal reader, inquiry (`mailto:`), footer with the licence notice.
- **Content:** 5 fictional projects in `src/data/projects.ts`, each with an 8-part case study and a status label. All project art is original SVG (`components/art/ProjectArt.tsx`). Six licensed photos serve as captioned mood references only.
- **Dependencies:** react, react-dom, 3 Fontsource fonts. No animation or UI library.
- **Path:** `/<repo>/monograph/`.
- **Known limitations:**
  - Frontend demo only; the form drafts an email and sends nothing.
  - The `.example` email is a placeholder.
  - Unsplash/Pexels photos must not ship unaltered in a paid download.
  - The journal contains preview excerpts only.
- **Reusable lessons:**
  - Unlayered CSS like `.line-in > span { display:block }` beats Tailwind utilities. Put flex layouts on an inner element.
  - SVG `<text>` in art must be constrained with `textLength` + `lengthAdjust`, or it overflows when the font or axis changes.
  - Rotated decorative text can become the LCP element; keep it small and un-delayed on mobile.
  - Preload the hashed LCP font with a post `transformIndexHtml` hook that reads `ctx.bundle`.
  - Cap mega display type by viewport height (`min(…vw, 19svh)`) so CTAs stay above the fold.
  - A `short` custom variant (`@custom-variant short (@media (max-height: 34rem))`) trims extras on landscape phones.
  - A hidden fixed overlay must be `display:none`, not `opacity:0`, or geometry-based overflow checks flag it.
  - `useActiveSection(ids, 'last')` lets an incoming stacked step win the active band.
  - Check sourced photos at full resolution for logos.
  - Never run a bare `npx prettier`: its defaults differ from the repo style (no semicolons, single quotes, ~140 columns).

### 005 — AEROLUX (built 2026-12-05)

- **Design ID:** 005. **Folder:** `apps/aerolux/` (`@devengine/aerolux`). Research is in `docs/research/aerolux.md`.
- **Category:** Luxury Travel / Hospitality. A fictional international brand curating extraordinary stays and experiences.
- **Concept:** "the horizon line".
  - **Wordmark:** the O is a half-sun on a line.
  - **Markers:** gold-rule section markers.
  - **Indexing:** destinations 01–06 with regional coordinates.
  - **Texture:** topographic contours on the ocean bands.
  - **Photography:** cinematic, full-bleed, alternating with ivory editorial sections.
- **Palette:**
  - Base: ivory `#F5F2EA`, sand `#E8DFD0`, stone `#C7BBA9`, ocean `#142E35`, teal `#193B42`, charcoal `#242522`.
  - Accents (graphic only): gold `#A98E64`, terracotta `#B97962`, sage `#829083`.
  - Text-safe variants: gold-ink `#6F5A3A` (5.0:1 on sand), terra-ink `#8D5440`, sage-ink `#5F6D61`, muted `#5C605A` (the brief's `#747873` failed AA), mist `#A9B4AD` and pearl `#D9CFBE` on ocean.
- **Typography:** Fraunces Variable (`standard` = opsz + wght, plus italic) for headlines; Geist Variable for UI and prices.
- **Destinations:** the Maldives, Amalfi Coast, Bali, Marrakech, Kyoto, the Dolomites.
- **Properties (conceptual):** Azure Cay Private Island, Casa Solenne, Sereia Cove, Alira Dunes, Kiso House, Valea Lodge. The data lives in `src/data/*.ts`, with illustrative USD rates and multi-tag types, experiences and styles.
- **Sections (18):**
  1. announcement
  2. header with mega-menu, search dialog and mobile overlay
  3. art-directed hero with "Plan your escape" bar
  4. introduction
  5. destination discovery
  6. curated stays
  7. featured Azure Cay
  8. property detail panel
  9. experiences
  10. preference concierge
  11. why AEROLUX
  12. chapters
  13. journal
  14. illustrative travel notes
  15. reservation inquiry
  16. newsletter
  17. final CTA
  18. footer with licence notice
- **Interactive features:**
  - Search, plus destination, type, experience and price-band filters with counts; sort.
  - Shared destination selection across sections.
  - Property panel with keyboard gallery and a `#stay/<id>` deep link.
  - Preference matching, labelled illustrative and not AI.
  - Inquiry:
    - date validation, guest/room steppers and capacity rules
    - pre-fill from the hero bar or a property
    - a live summary and an honest result with "Copy summary"
    - a mailto only if `site.inquiryEmail` is set (empty on purpose)
  - Honest newsletter.
- **Dependencies:** react, react-dom, 2 Fontsource fonts. No animation, UI or state library.
- **Path:** `/<repo>/aerolux/`.
- **Known limitations:**
  - Frontend demo only: no availability, booking, payment or email.
  - Photos are Unsplash and must not ship unaltered in a paid download.
  - A few photos come from public landmarks (see ASSET_CREDITS.md).
  - Journal and travel notes are editorial previews.
  - `inquiryEmail`, socials and `purchaseUrl` are unset.
- **Reusable lessons:**
  - **`Modal` renders its children only while open** (and during exit). Mounting every closed dialog's contents pushed first paint past font discovery, and Lighthouse's simulated mobile FCP jumped from 1.1 s to 3.0 s (score 88 → 99 after the fix).
  - **Child effects run before parent effects.** A child that clears the URL hash on mount will erase a deep link before the parent can read it, so only clear on an open → closed transition.
  - **In `input[type=search]` inside a `<dialog>`,** Chrome's Escape clears the field and swallows `cancel`. Handle Escape on the input.
  - **`scroll-snap` ignores padding;** add `scroll-padding-inline` so a snap strip keeps its gutter.
  - **Grids containing `nowrap` snap strips need `grid-cols-1`** (again).
  - **Grid rhythm:** cycle spans `[4,2,2,4,3,3]` on a 6-column grid and stretch the last item to fill, so rows never end ragged.
  - **Overlays:** a closed sheet inside a section duplicates its controls for selectors; scope tests to `:visible`.

### Standing rule — DevEngine licence notice (confirmed by the owner, 2026-12-05)

- **Every** DevEngine landing page must show the standard DevEngine licence notice and the line "© <year> DevEngine. All Rights Reserved." in its footer.
- The wording must be identical across designs; only the project name changes. Reference implementations: `templates/landing-page-starter/src/components/LicenceNotice.tsx`, and the `LicenceNotice` in each app.
- Never replace it with fictional-brand copyright ownership.
- Never invent a purchase URL or support email.
- **Official links (supplied by the owner, 2026-12-05):** every design's `src/data/site.ts` now sets
  - `legal.purchaseUrl`: `https://www.devenginehq.com/landing-page-designs`, which links "DevEngine" in the notice;
  - `legal.contactUrl`: `https://www.devenginehq.com/home#contact`, which links "the DevEngine team".

  The notice wording is unchanged; only the links were added. New apps inherit both links from the starter template.
- The starter template includes the notice, and `pnpm new:app` writes the project name into `src/data/site.ts`.

---

**Current source of truth:** this repository is a DevEngine landing-page monorepo, using static Vite/React/TypeScript apps and one combined GitHub Pages deployment. Do not silently switch it to a different hosting or rendering architecture.
