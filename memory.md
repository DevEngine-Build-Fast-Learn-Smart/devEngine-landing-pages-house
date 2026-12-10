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

### 006 — AURUM (built 2026-12-06)

- **Design ID:** 006. **Folder:** `apps/aurum/` (`@devengine/aurum`). Research is in `docs/research/aurum.md`.
- **Category:** Fintech / Digital Banking. A **fictional** digital banking and personal-finance product concept: not a bank, no licence, no financial service.
- **Concept:** "a ledger, made calm".
  - **Grid:** a faint ledger grid.
  - **Surfaces:** navy and ivory.
  - **Accent:** mint as the single accent.
  - **Brand mark:** the "Au 79" element tile.
  - **Imagery:** UI only, with no photography.
- **Palette:**
  - Base: navy `#101B2A`, deep `#172536`, ink `#29313D`, surface `#F5F7F5`, line `#E3E7E5`, mint `#B5F2D2`, gold `#C3A36A` (on navy only).
  - Text-safe variants: muted `#56606C` (the brief's `#7D8793` failed AA), gold-ink `#7A5F2C`, pos-ink `#237250`, neg-ink `#A8423F`, mist `#A7B3C0` on navy.
- **Typography:** Sora Variable for display; Public Sans Variable for the UI and all figures, with tabular lining numerals and `nowrap`.
- **Data:**
  - **Source:** one consistent sample set in `src/data/`, with 21 Nov-2026 transactions.
  - **Balances:** spaces total $24,680.50. Available = total − pending expenses.
  - **Cross-checks:** goals sum to the space balances; budgets use real category spend (Travel is over budget on purpose); the Jan–Oct series has internally consistent splits.
- **Sections (18):**
  1. announcement
  2. header
  3. hero
  4. philosophy
  5. interactive dashboard (`#overview`)
  6. cards
  7. insights
  8. budgets
  9. goals
  10. money movement
  11. history
  12. features (`#banking`)
  13. security concept
  14. mobile showcase
  15. how it works
  16. FAQ
  17. final CTA
  18. footer
- **Interactive features:**
  - **Balance and dashboard:** a global hide-balance toggle; a 6-tab ARIA dashboard.
  - **Cards:** card switch, freeze and masked details.
  - **Insights:** Week / Month / Year ranges, an interactive bar chart and a donut with category focus.
  - **Budgets and goals:** editable budget limits; a goal contribution preview.
  - **Transfer:** a simulated transfer using the **exact** required wording.
  - **History:** transaction search, filter, sort and details dialog.
  - **Security and mobile:** the security concept (devices, alerts); phone screens that mirror live state.
- **Dependencies:** react, react-dom, 2 Fontsource fonts. No chart, animation, UI or state library.
- **Path:** `/<repo>/aurum/`.
- **QA (2026-12-06, local preview build):**
  - Lighthouse mobile 100/100/100/100 and desktop 100/100/100/100.
  - axe: 0 violations.
  - Interactions: 40/40.
  - Viewports: 21 checked, no overflow.
- **Known limitations:** frontend demo only; state resets on reload; `site.socials` unset.
- **Reusable lessons:**
  - **Implicit grid columns are `auto`,** so a `grid` with no `grid-cols-*` grows to its widest `nowrap` amount and clips at 320 px. AURUM sets `.grid { grid-template-columns: minmax(0, 1fr) }` in the base layer; any `grid-cols-*` utility still overrides it.
  - **`.on-dark` descendant styles leak into white cards** placed inside a dark section. Scope `on-dark` to the dark column, not the section.
  - **A panel rendered twice** (dashboard tab plus its own section) needs `useId()`-based ids, including SVG gradient ids (strip the non-alphanumeric characters `useId` returns).
  - **`role="radio"` must not carry `aria-pressed`;** style segment controls from `aria-checked` as well.
  - **A fixed axis step of 1/2/2.5/5/10 overshoots** (5,200 → 10,000). Use finer nice steps (…, 5, 6, 8, 10).
  - **Overflow checks** must also compare each figure to its own parent box, not just to the viewport, because clipped containers hide overflow from a document-width check.

### 007 — SAVORÉ (built 2026-12-06)

- **Design ID:** 007. **Folder:** `apps/savore/` (`@devengine/savore`). Research is in `docs/research/savore.md`: 11 of 17 references were readable; Disfrutar (HTTP 523), Le Bernardin (JS-only), the OpenTable article (timeout), uiverse (403) and nicelydone (sign-in) were not.
- **Category:** Fine Dining / Restaurant. A **fictional** contemporary fine-dining restaurant: no venue, address, chef, awards, booking system or beverage sales.
- **Concept:** "an evening, in courses".
  - **Grounds:** dark wine/burgundy evening sections alternate with ivory/cream daylight sections.
  - **Motifs:** arched image frames, a circular "plate" frame in the journey, and a copper lozenge ornament.
  - **Imagery:** low-key editorial food and interior photography.
- **Palette:**
  - Base: burgundy `#401D28`, wine `#281318`, charcoal `#191716`, ivory `#F4EFE6`, cream `#E8DDCE`, soft `#FFFDF9`, line `#D8CEC0`, ink `#2A2422`.
  - Accents: copper `#AE8063` and grey `#837D75` are graphics only (~3:1 on ivory). Gold `#B49A71` and mist `#B8ACA0` are for text on dark.
  - Text-safe on light: copper-ink `#7A4F33` (5.2:1 on cream) and muted `#655E56`.
- **Typography:** Cormorant Garamond Variable (roman and italic) for display; Manrope Variable for the UI; IBM Plex Mono 400/500 for course numbers and prices.
- **Data (`src/data/`):**
  - `menu.ts`: 20 items in 8 categories, with dietary markers, allergens, featured/seasonal flags and illustrative prices.
  - `dishes.ts`: the 8-course journey with cellar and non-alcoholic pairings, and the signature ids.
  - `experiences.ts`, `journal.ts` (5 articles plus 9 FAQ), and `images.ts` (generated).
- **Sections (19):**
  1. announcement
  2. header
  3. hero (separate mobile crop)
  4. philosophy
  5. tasting journey
  6. menu
  7. signature
  8. ingredients
  9. kitchen
  10. pairings
  11. space
  12. private dining (`#experiences`)
  13. guest experience
  14. gallery
  15. reservation
  16. journal
  17. FAQ
  18. final CTA
  19. footer
  
  Plus a mobile bottom action bar.
- **Interactive features:**
  - **Journey:** ARIA tabs with prev/next and a "03 / 08" counter.
  - **Menu:** category switch, 6 dietary filters, search, reset, empty state and live count.
  - **Dialogs:** dish detail dialog with second photo and allergen note; journal reading dialog.
  - **Private dining:** vertical tabs; "Make an Inquiry" presets the reservation form.
  - **Gallery:** lightbox with keys, swipe and focus restore.
  - **Reservation preview:** validation and a summary using the **exact** required wording. No reference numbers, no availability, no network request; mailto only if `site.reservationEmail` is set (empty by default).
  - **FAQ:** native `<details>`.
- **Images:**
  - 35 Unsplash photos (licence verified, no Unsplash+) built by `scripts/build-images.sh`.
  - Dishes get 320/640/1024/1600 widths; ~9.9 MB of AVIF+WebP in `public/images`.
  - `vite.config.ts` preloads the art-directed hero AVIF (`media` per crop) and the latin Cormorant face.
- **Dependencies:** react, react-dom, 3 Fontsource fonts. No animation, UI or state library.
- **Path:** `/<repo>/savore/`.
- **QA (2026-12-06, local preview build):**
  - Lighthouse mobile 100/100/100/100 (LCP 1.9 s) and desktop 100/100/100/100.
  - axe: 0 violations (desktop, mobile, dialog open).
  - Interactions: 69/69.
  - Viewports: 20 checked (320–2560 plus two landscapes), no overflow.
- **Known limitations:** frontend demo only; state resets on reload; some stock photos are close matches rather than exact dishes, so the dish copy was written to match the photos.
- **Reusable lessons:**
  - **Section heading ids** (`menu-title`) can collide with overlay ids. Name overlay ids distinctly (`nav-title`).
  - **Horizontal swipe via pointer events** is cancelled by the browser's pan (`pointercancel`). Use touch events or `touch-action: pan-y`.
  - **A JS-rendered hero image is discovered late** (mobile LCP 3.9 s → 1.9 s). Inject `<link rel=preload as=image imagesrcset media>` per art-directed crop at build time.
  - **Check eyebrow/accent text against every ground it sits on;** a colour that passes on ivory can fail on cream.
  - **A tall lead card in an auto-row grid** stretches the row to the image's intrinsic height. Make the image absolute inside a `flex-1` frame so the neighbouring column sets the height.

### 008 — PULSEFORM (built 2026-12-06)

- **Design ID:** 008. **Folder:** `apps/pulseform/` (`@devengine/pulseform`). Research is in `docs/research/pulseform.md`: 15 of 18 references were readable; uiverse (403), nicelydone (sign-in) and the Finewright guide (404) were not.
- **Category:** Fitness / Wellness. A **fictional** boutique fitness and performance studio: no address, real coaches, certifications, testimonials, member numbers, scheduling or membership system.
- **Concept:** "a training system, not a gym template".
  - **Grounds:** deep charcoal/carbon. Neutral light grounds only for the manifesto, first visit, community and FAQ; a warm stone ground for recovery.
  - **Lime:** used only for CTAs, active/selected states, metrics and highlights.
  - **Motifs:** a three-bar level meter (the wordmark echoes it) and one CSS geometric pattern per program (`.pat-form` … `.pat-restore`), so the six programs never look like identical cards.
- **Palette:**
  - Base: charcoal `#111311`, carbon `#090B09`, surface `#1C211C`, graphite `#303630`, line `#353C35`, white `#F7F8F4`, grey `#A2A9A0`, neutral `#EDEFE8`.
  - Lime: `#C8F31D`, bright `#D8FF4E`, soft `#EAF5C5`.
  - Lime is never text on light grounds. Lime-ink `#4D6200` (5.9:1 on neutral) and slate `#596057` (5.6:1) are the text-safe accents on light.
  - Recovery uses stone `#ECE6DB` with warm-ink `#2B2823` and warm-muted `#4F564E`.
- **Typography:** Barlow Condensed 500/700/800 (static, latin) for uppercase display; Manrope Variable for the UI; `.num` utility for tabular numerals on times, prices and counts.
- **Data (`src/data/`):**
  - `programs.ts`: 6 programs with tone, focus, expect and equipment.
  - `classes.ts`: the brief's 27-entry sample week, plus `featured` (6 formats pointing at real timetable ids), `endTime`, `upcomingDates` and `formatDate`.
  - `coaches.ts` (4 fictional, `conceptual: true`), `memberships.ts` (plans, comparison and intro packages), `journal.ts` (5 undated articles), and `site.ts` (disclosure, health note, nav and 10 FAQ).
  - `images.ts` (generated).
- **Sections (20):**
  1. announcement (dismissible, rotating on mobile)
  2. header
  3. hero (separate mobile photo)
  4. manifesto
  5. training system
  6. featured sessions
  7. schedule
  8. class detail dialog
  9. coaches
  10. studio
  11. membership
  12. first visit
  13. personal training
  14. community
  15. recovery
  16. gallery
  17. journal
  18. FAQ
  19. final CTA
  20. footer

  Plus a mobile bottom action bar (First Visit / Book a Class).
- **Interactive features:**
  - **Training system:** bento grid of 6 distinct tiles → a detail panel with a program switcher, sample-schedule entries and "See X in the schedule" (presets the schedule filters). "All programs" returns focus to the tile.
  - **Schedule:** day radiogroup (roving tabindex, arrows/Home/End, defaults to today, plus "Whole week"), program/level/coach selects, search, clear, live count and empty state. Stacked rows on mobile.
  - **Filter presets:** program tiles, coach CTAs, recovery and footer links push filters through the store `scheduleKey` preset.
  - **Class/session dialog** and **booking inquiry:** session select, 4 upcoming dates for that weekday, derived start time, validation, focus on the first error, and a summary using the **exact** required sentence. No mailto unless `site.studioEmail` is set (empty by default).
  - **Membership:** plan radiogroup (Core default), detail view, intro-package selector, a comparison table highlighting the selected plan, and an inquiry dialog (no payment, account or sending). Personal training reuses the inquiry dialog as a consultation.
  - **Coaches:** roster with hover/press selection.
  - **Gallery:** lightbox with keys, swipe and focus restore. **Journal:** reading dialog. **FAQ:** native `<details>`.
- **Billing selector:** omitted on purpose — there is no second honest set of values to switch to.
- **Images:**
  - 32 Unsplash photos (licence verified, no Unsplash+) built by `scripts/build-images.sh`; coach portraits use 480/800/1200 widths. ~10 MB AVIF+WebP.
  - The desktop hero is mirrored with CSS so the athletes sit away from the headline.
  - `vite.config.ts` preloads the hero AVIF per crop and the Barlow Condensed 800 face.
- **Dependencies:** react, react-dom, 2 Fontsource fonts. No animation, UI or state library.
- **Path:** `/<repo>/pulseform/`.
- **QA (2026-12-06, local preview build):**
  - Lighthouse mobile 100/100/100/100 (LCP 1.1 s) and desktop 100/100/100/100 (LCP 0.3 s).
  - axe: 0 violations (desktop, mobile, booking dialog with errors, class dialog).
  - Interactions: 91/91.
  - Viewports: 20 checked (320–2560 plus two landscapes), no overflow or clipping.
  - No third-party requests and no storage use.
- **Known limitations:** frontend demo only; state resets on reload; the schedule has no real dates beyond the computed upcoming weekdays; four photos share one photographer and two come from one shoot.
- **Reusable lessons:**
  - **An `sr-only` (absolute) span inside a horizontally scrolling chip** escapes the scroller and widens the document if the chip is not `position: relative`.
  - **A full-width highlight block behind display type with line-height < 1** covers the line above. Inset the background vertically (`background-size: 100% 84%`).
  - **Decorative large numbers still need 3:1** for axe; a giant decorative wordmark is simplest as SVG `<text>`.
  - **`text-transform: uppercase` changes `innerText`** in tests; compare case-insensitively.

### 009 — VESTORA (built 2026-12-06)

- **Design ID:** 009. **Project:** VESTORA. **Folder:** `apps/vestora/` (`@devengine/vestora`). **Category:** Real Estate / Property Development. Research is in `docs/research/vestora.md`. Readable: 21st.dev, uilora, forgegui, sceneai, kexsio, designspells, Compass, Knight Frank, Douglas Elliman and The Agency (via curl). Not readable: uiverse (403), nicelydone (sign-in), Sotheby's (WAF), Christie's (JS shell), Zillow (403) and the Zendesk article (403).
- **Positioning:** a **fictional**, architecture-led property house. It has a small curated collection to buy and rent, two concept developments and a seller service. Real agencies, licences, addresses, agents, testimonials, transaction figures and contact details are never invented (`site.contact.email` is `''`, `socials` is `[]`).
- **Concept:** "drawn with care". The visual language is architectural drawing: plan-mark logo, corner registration marks, blueprint grid fields, a schematic map and data-driven floor plans, all on ivory and limestone grounds.
- **Palette:**
  - Grounds: ivory `#F8F7F2`, limestone `#F2F0E9`, paper `#FFF`.
  - Dark: ink `#222522`, slate `#344139`.
  - Accents: sage `#A6B0A1`, sage-soft `#E3E7DF`, bronze `#9C8667` (decorative only).
  - Text-safe secondary colours: muted `#5C5F58` (6.1:1), bronze-ink `#73603F` (5.6:1), taupe `#C6BAA8` (muted on dark).
  - Decorative line `#DADBD3`; field stroke `#7D8579` (3.4:1); error text `#9B2C1F` on light and `#F0A595` on dark.
- **Typography:** Instrument Serif 400 regular and italic (display; `<em>` in headings is italic) and Manrope Variable (UI). `vite.config.ts` preloads `instrument-serif-latin-400-normal` and the hero AVIF per crop (mobile `max-width: 639px`).
- **Property catalogue (`properties.ts`):** 11 entries, all priced in USD with a disclosure sentence per listing type.
  - Buy (6): Solis, Meridian, Alder, Verda, Rowan, Kora.
  - Rent (3): Atelier, Nørre, Tembusu.
  - Developments (2): Verdan Heights, Cove Residences.
  - Locations (`locations.ts`): 8 cities in 3 regions (Europe, Gulf, Asia), each with schematic coordinates.
- **Development catalogue (`developments.ts`):** stages Concept → Design Development → Planned → Proposed Completion. Verdan Heights is at Design Development and Cove Residences at Concept. Each has unit types with "from" prices. No construction, approval or completion is claimed.
- **Search architecture (`lib/search.ts`, pure functions):**
  - `filterProperties`, `sortProperties` (5 sorts), `activeLabels` (each removable chip carries its own clear transform), `withMode` (clears budget bounds when the mode changes) and `clearFilters` (keeps the mode).
  - Modes: sale, rent and development. Keyword matching ignores accents and folds `ø`.
  - Presets enter through the store's `presetKey` counter (state adjusted during render). Hero search, location cards, footer and mobile menu all use it.
- **Map/list interactions:**
  - The map is schematic SVG (grid, region ellipses, dashed route), transformed by a view `{x, y, w}`; region chips and zoom set that view.
  - Markers are HTML buttons placed in %. Out-of-view markers get `tabIndex=-1` and `aria-hidden`.
  - Selecting a marker shows a preview card and highlights the result; hovering a result highlights its marker.
  - Marker names are visible count plus sr-only text ("1 property in Lisbon, Portugal"), so the accessible name contains the visible label.
- **Comparison and saved:**
  - Compare holds up to 3, in memory, with a desktop table, mobile stacked cards and a note when listing types are mixed.
  - Saved persists in localStorage `vestora:saved`, checked against `propertyById` on load. A shortlist dock shows the counts.
  - Announcements go through a polite live region; an alternating NBSP makes repeated messages re-announce.
- **Floor-plan system (`floorplans.ts`, `ui/FloorPlan.tsx`):**
  - One plan per property, with rooms in metres drawn at `U=10` units per metre.
  - Wall hatching uses a `useId` pattern id. Labels fit or rotate, and each plan has a scale bar and north arrow.
  - Internal room areas sum exactly to the stated area (checked by script). There is a zoom dialog.
- **Inquiry interactions (`ui/InquiryForm.tsx`):**
  - A declarative `FieldDef[]` engine covers viewing, property, development (unit values like `verdan-heights:3br`) and seller valuation inquiries.
  - Validation: required, email, date (today to +1 year), number range and minimum length.
  - Errors: a focused error summary (role=alert) with links to the fields, plus `aria-invalid` and `aria-describedby`.
  - Success: a preview with the exact `DEMO_MESSAGE` and focus on its heading. Nothing is sent.
- **Dialogs:** reuse the pulseform Modal (native `<dialog>`, mounted only while open, exit animation). A "last id" pattern keeps the content in place during the exit animation.
- **Images:** 53 Unsplash photos (licence verified, no Unsplash+) built by `scripts/build-images.sh` (HERO widths 960/1600/2400, editorial 640/1024/1600). ~24 MB AVIF+WebP in `public/images`. `images.ts` is generated.
- **Major dependencies:** react, react-dom, `@fontsource/instrument-serif`, `@fontsource-variable/manrope`. No UI, animation, map or state library, and no third-party requests.
- **Deployment path:** `/<repo>/vestora/`.
- **QA (2026-12-06, local preview build):**
  - Lighthouse mobile 100/100/100/100 (LCP 1.1 s, CLS 0) and desktop 100/100/100/100 (LCP 0.3 s).
  - Interactions plus axe: 134/134, with 0 axe violations on desktop, mobile and the dialogs.
  - Viewports: 20 checked (320–2560 plus two landscapes), no overflow or clipping.
- **Known limitations:**
  - Frontend demo only. Inquiries are previews, and nothing is sent or scheduled.
  - The map is not geographic.
  - Only the saved list persists.
  - Photo notes: cove-1 was shot in Miami Beach (used for a fictional Abu Dhabi development and never captioned as a real place); the seller photo may be virtually staged; several photographers appear more than once.
- **Reusable lessons:**
  - **A Tailwind grid with `md:grid-cols-12` needs an `md:col-span-*` on every child.** A child with only `lg:col-span-*` collapses to one column (about 36 px) at md. The viewport sweep caught it because a button overflowed its parent.
  - **axe `label-content-name-mismatch`:** an `aria-label` must contain the visible text. Prefer visible text plus sr-only spans, or `aria-label="Explore Property, <name>"`.
  - **Chrome inserts a space** between an absolutely positioned label span and a following sr-only span in the accessible name ("Lisbon , Portugal"). Match test locators loosely.
  - **Map region views:** check that every marker in the region fits within the view's computed height (`w × 580/1000`), not just its width.

### 010 — LUMORA (built 2026-12-06)

- **Design ID:** 010. **Project:** LUMORA. **Folder:** `apps/lumora/` (`@devengine/lumora`). **Category:** EdTech / Online Learning. Research is in `docs/research/lumora.md` (15 of 24 reference URLs readable; the blocked sources are recorded there).
- **Positioning:** a **fictional** online learning platform for curious adults. Learning is shown as a visible journey: categories → paths → courses → lessons → practice → projects → progress. No accreditation, certificate, placement or outcome claims; the brief's disclosure sentence is used verbatim (`site.disclosure`). No contact details are invented.
- **Tagline flag:** "Learn Without Limits." (from the brief) matches a major learning platform's headline. It was kept as specified and flagged to the owner. The brief's alternative, "Your next chapter starts with learning.", can be swapped in via `site.ts`.
- **Concept:** "light on paper". Paper grounds, ink navy, one cobalt, pastel category fields, and original SVG course covers, path diagrams and lesson visuals instead of UI screenshots.
- **Palette:**
  - Grounds: paper `#FAF9F6`, white; dark sections ink `#202746`.
  - Accents: cobalt `#3156D8` (text-safe), electric `#4777F5` (decorative only), sky `#A9BDFF` (accent on dark).
  - Text-safe secondary colours: muted `#5A6071`, violet-ink `#6447C4`, success-ink `#237A59`, error-ink `#B42318`, on-dark-muted `#C3C8DA`; field stroke `#8A8FA0`.
  - Pastels: blue-soft, violet-soft, mint, orange-soft, yellow-soft, rose-soft.
  - The brief's muted `#73798A` measured 4.13:1 on paper (fails AA) and was replaced with `#5A6071`.
- **Typography:** Sora Variable (display) and Inter Variable (UI), via Fontsource. `vite.config.ts` preloads the Sora latin face (the hero headline is the LCP element).
- **Catalogue (`courses.ts`, `lib/catalog.ts`):** 17 courses in 6 categories, each with a module/lesson curriculum. Duration and lesson counts are derived from the curriculum. Filters: category, level, duration bucket (lt2 / 2to5 / 5to10 / 10plus), price and instructor. Six sorts. Search covers title, short, category, instructor, topics and skills. Load more in steps of 9; mobile filter drawer.
- **Paths (`learning-paths.ts`):** Frontend Developer, Product Designer, Creative Brand Builder, Data & AI Explorer. Steps reference existing courses; totals and progress are derived. Path dialog is sequential (prev/next).
- **Lesson and quiz (`lessons.ts`, `quizzes.ts`):** the player opens course c03, module 3. Lessons 1–4 have full content, original example visuals and activities (choice tasks; lesson 2 is a spacing slider, 24–40 good). Notes persist in `lumora:lesson-notes`. Lesson 5 is a 5-question knowledge check with explanations, locked answers and retry.
- **Progress state (`lib/store.tsx`, `lib/progress.ts`):**
  - `ProgressProvider` is a reducer persisted to `localStorage` `lumora:demo-progress` (version 1), with a polite live region; achievements dispatch a `lumora:achievement` event for the toast.
  - Pure derivations: course, path and category progress; mastery states not-started / exploring (<25%) / practicing (25–60%) / confident (60–<100%) / completed; six achievements (first-lesson, explorer, knowledge-check, first-course, first-project, weekly-goal at 180 min).
  - Weekly activity is keyed by ISO day (last 7 days ending today), so the seed stays valid on later visits.
  - Seed: Riley (sample learner) enrolled in c03/c01/c08 (~37/26/9%), c15 wishlisted, 120 min this week. "Reset demo progress" restores it.
- **UI state (`lib/ui.tsx`):** catalogue filters plus a single `dialog` union (course / path / project / article / signin / plan / teams). Sign In, Start Learning, plans and teams open explanatory dialogs; nothing is submitted.
- **Reused patterns:** VESTORA's Modal (native `<dialog>`, mounted only while open, exit animation), Picture, `useReveal`, `useActiveSection`. New `useLatest` hook keeps dialog content during the exit animation.
- **Images:** 17 Unsplash photos via `scripts/build-images.sh` (imgix crops per slot; every source converted to sRGB with `sips -m` before `avifenc --ignore-icc`, because one source embeds a custom monitor ICC profile). ~4.3 MB AVIF+WebP. `images.ts` is generated.
- **Major dependencies:** react, react-dom, `@fontsource-variable/sora`, `@fontsource-variable/inter`. No UI, chart, animation or state library, and no third-party requests.
- **Deployment path:** `/<repo>/lumora/`.
- **QA (2026-12-06, local build):**
  - Lighthouse mobile 100/100/100/100 (LCP 1.1 s, TBT 10 ms, CLS 0) and desktop 100/100/100/100 (LCP 0.3 s).
  - Interactions: 61/61 (catalogue, paths, lesson, quiz, dashboard tabs, persistence, dialogs, focus, mobile menu and drawer), no console errors.
  - axe: 0 violations at 1440 and 375, on every dashboard tab, the course and path dialogs and quiz feedback.
  - Viewports: 20 checked (320–2560 plus landscapes), no overflow.
- **Known limitations:** frontend demo only (no accounts, enrolment, payments, video or certificates). Instructors are fictional people shown with stock portraits. Only demo progress, notes and the announcement dismissal persist.
- **Reusable lessons:**
  - **Scope `.on-dark` tightly.** Putting a dark-surface utility scope on a whole dashboard turned the light-panel chart bars pale; scope it to the dark sidebar only.
  - **Flex bar charts need an inner `flex-1` container** with explicit height; percentage heights on bars in an auto-height flex row collapse.
  - **Outlined (stroke-only) numerals fail axe contrast.** Use solid colour for numbered markers.
  - **Scrollable tables need `tabIndex={0}` and `role="region"` with a label** (axe `scrollable-region-focusable`).
  - **`.btn` labels must be allowed to wrap below ~22.5 rem**, or long CTA labels overflow at 320 px.
  - **Strip custom ICC profiles before encoding.** A source with a custom monitor profile can render posterised; convert to sRGB first.

### 011 — VOLTÉ (built 2026-12-06, polished 2026-12-06)

- **Design ID:** 011. **Project:** VOLTÉ. **Folder:** `apps/volte/` (`@devengine/volte`). **Category:** E-commerce / Consumer Electronics. Research and provenance are in `docs/research/volte.md`.
- **History:** first built in a separate (Codex) session, then rebuilt in a polish pass at the owner's request. The polish replaced a single-line 32 KB `App.tsx` and 46 KB of single-line CSS with a modular, readable structure. The owner confirmed this session should finish VOLTÉ while the other session was paused.
- **Concept:** an "editorial electronics atelier": obsidian hero and campaign, bright paper catalogue, one cobalt (`#2864FF`; text-safe `#1D4EE0`) and one lime (`#C8FF39`, on dark only), soft per-category tone stages. Space Grotesk Variable (display) + Inter Variable.
- **Product imagery:** every product is an original SVG in `components/DeviceArt.tsx` (22 forms, repainted per finish, three gallery views). Stock "product photos" were rejected because they would show real, possibly branded devices as fictional VOLTÉ products.
- **Photos:** the hero is an original generated image of unbranded devices (master in `scripts/masters/`, shipped as AVIF/WebP, 1.7 MB → 28 KB). Four Pexels editorial photos appear only in the lifestyle tiles, labelled as not showing VOLTÉ products.
- **Catalogue:** 24 fictional products, four per category, BDT prices. "AIRBOOK" and "NEST MINI" matched real products and were renamed FOLIO and DOME MINI.
- **Architecture:**
  - `lib/router.ts`: hash routes (home, shop, category, search, product, compare, wishlist, cart, checkout, order-confirmation). In-page anchors don't reset the view; unknown slugs show a not-found state.
  - `lib/shop.tsx`: `ShopProvider` with bag (keyed by product + finish), saved, comparison (max 3), demo code, single open dialog, toasts. localStorage keys `volte:cart` / `volte:wishlist` / `volte:compare`, validated against the catalogue on load.
  - Views: `Home`, `Shop`, `Product`, `Lists` (compare, saved), `Bag` (bag, checkout, confirmation). Dialogs reuse the LUMORA native-`<dialog>` Modal and `useLatest`.
- **Interactions:** two-step finder (category + budget), compare preview that loads ARC ONE vs ARC MINI, differences-only comparison, demo codes `VOLTE10` / `WELCOME5`, flat illustrative delivery BDT 590, and a validated checkout with a focused error summary. Placing the demo order clears the bag and shows a local reference.
- **Fixes made in the polish:**
  - Under reduced motion every section was invisible (`useReveal` returned early but the CSS still hid sections). Now content is visible by default and only below-the-fold elements are armed.
  - The footer used a shortened licence text; it now uses the standard `LicenceNotice` (wording identical).
  - Header icons and badges overlapped on desktop and mobile; overlays had no Escape or focus handling; detail-page thumbnails were non-functional; headings collided with paragraphs; `.image-cache/` was not git-ignored; the image script listed six uncredited sources; dead template files were removed.
- **QA (2026-12-06, local Pages build):**
  - Lighthouse mobile 100/100/100/100 (LCP 1.1 s, TBT 0 ms, CLS 0) and desktop 100/100/100/100 (LCP 0.3 s).
  - Interactions plus axe: 54/54, with 0 axe violations on home (1440, 390), shop, product, compare, bag, checkout errors, confirmation, quick view, search and the mobile menu.
  - Viewports: 20 checked (320–2560 plus two landscapes), no overflow or clipping.
- **Reusable lessons:**
  - **Reveal animations must default to visible.** Hide only elements the script has armed, never via a global `html.js` selector, or reduced-motion users get a blank page.
  - **`type="search"` swallows the first Escape** (it clears the field) inside a `<dialog>`. Use `type="text"` with `inputMode="search"` for dialog search fields.
  - **A wide grid card spanning two columns needs n+1 columns** for n cards in one row; use weighted columns (`1.7fr 1fr 1fr 1fr`) instead.
  - **React Compiler lint** flags `Math.random()` and `location.hash = …` inside components, even in event handlers. Move them into module-level helpers.
  - **Check for other agents** (e.g. a Codex session) editing the same app before rewriting files; compare modification times and ask the owner who owns the work.

### 012 — GLOSSÉ (built 2026-12-06, completed & polished 2026-12-07)

- **Design ID:** 012. **Project:** GLOSSÉ. **Folder:** `apps/glosse/` (`@devengine/glosse`). **Category:** E-commerce / Premium Beauty, Skincare, Cosmetics & Personal Care. Research is in `docs/research/glosse.md`.
- **Brand identity:** Tagline “Your Ritual. Your Radiance.” Fictional luxury beauty destination balancing warm Porcelain (`#FAF8F5`), Warm White (`#FFFDFC`), Soft Cream (`#F1EBE4`), and Espresso (`#302422`) surfaces with controlled Rosewood (`#A65D68`, AA text `#8C4752`) and Dusty Rose (`#D8B6B4`) accents rather than an all-pink template.
- **Typography:** Cormorant Garamond Variable (roman + italic) for editorial serif headlines; DM Sans Variable for UI and tabular BDT (`৳`) sample prices.
- **Catalogue (`src/data/catalog.ts`, `src/data/content.ts`):**
  - 29 fictional sample products across 5 categories (`skincare` 8, `makeup` 5, `fragrance` 6, `body-hair` 5, `tools-accessories` 5), including all 25 named products (`CLOUD VEIL`, `SKIN VEIL`, `SOFT SCULPT`, `GLOSS VEIL`, etc. — with legacy slug aliases preserved).
  - 20 `SKIN VEIL` foundation shades and 12 `SOFT SCULPT` concealer shades grouped by depth (`fair`–`deep`) and undertone (`cool`, `neutral`, `warm`), plus blush, lip, mascara, stone and pouch colourways.
  - 6 curated collections, 4 bundle builder sets, 6 scent profiles, 6 journal articles, educational ingredient glossary, 6-step beauty finder questions, and 8 site FAQ items.
- **Visual & packaging system:**
  - `ProductArt.tsx` renders 16 distinct SVG vessel kinds that dynamically update colour/fill when selecting shade swatches.
  - 9 unbranded editorial still-life masters (`scripts/masters/`) encoded via `scripts/build-images.sh` into 1.9 MB total of responsive AVIF + WebP assets (`public/images/{editorial,products}/`).
- **Routes (`src/lib/router.ts`, hash-based):** `#/`, `#/shop`, `#/category/:slug`, `#/product/:slug`, `#/collections`, `#/collections/:slug`, `#/beauty-finder`, `#/shade-finder`, `#/routine-builder`, `#/ingredients`, `#/journal`, `#/journal/:slug`, `#/rituals`, `#/search`, `#/wishlist`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/about`.
- **Major features:**
  - Mega-menus (hover + click, Escape & outside-click) + mobile navigation drawer.
  - 18+ homepage editorial sections including Makeup Discovery studio, CLOUD VEIL story, Texture storytelling tabs, Shade preview matrix, Bundle builder, Journal, Studio notes, Newsletter and FAQ.
  - `/shop` & `/category/:slug` with beauty-specific filters, 6 sorts, removable applied filter chips, mobile filter drawer, and recently viewed strip.
  - Product detail gallery with thumbnails, prev/next, touch swipe, lightbox with zoom, category-adaptive formula ledger, and sticky scroll purchase bar.
  - Persistent `glosse:*` state (`ShopProvider`): inline shade/size editing in Cart Drawer and Full Cart page, demo promo codes (`GLOSSE10`, `RITUAL5`), demonstration shipping estimates (`dhaka` / `outside`), wishlist preserving variants, validated Bangladesh checkout (`GLS-DEMO-...` local order reference).
- **Known limitations:** Frontend demonstration only (no real accounts, inventory, payments, clinical testing, or verified formulas); sample prices in BDT (`৳`).
- **Collection order note:** #011 VOLTÉ, #012 GLOSSÉ, #013 FORME LIVING.
- **GitHub Pages path:** `/<repo>/glosse/` (`dist-site/glosse/`).

### 013 — FORME LIVING (built 2026-12-07)

- **Design ID:** 013. **Project:** FORME LIVING. **Folder:** `apps/forme-living/` (`@devengine/forme-living`). **Category:** E-commerce / Architectural Furniture, Lighting, Storage & Interior Decor. Research is in `docs/research/forme-living.md`.
- **Brand identity:** Tagline “Make Space for Better Living.” Warm minimalist architectural palette uniting Warm Limestone (`#F5F1EA`), Soft Ivory (`#FAF8F5`), Natural Sand (`#DDD6CB`), Surface (`#FDFCF9`), Charcoal Ink (`#1F2421`), Deep Forest (`#324B3F`), and Muted Clay/Terracotta (`#8E4C2E`).
- **Typography:** Cormorant Garamond Variable for editorial display titles, DM Sans Variable for UI, and IBM Plex Mono for centimetre measurements and structured tabular specs.
- **Catalogue (`src/data/catalog.ts`, `src/data/content.ts`):**
  - 31 fictional sample pieces across 6 categories (`sofas-seating` 6, `tables` 5, `bedroom` 5, `lighting` 5, `storage` 5, `decor` 5), BDT (`৳`) sample pricing, finish swatches (`hex` + frame `accentHex`), configuration overrides, and strictly separated assembled vs. packaged carton sizes.
  - 5 rooms (`living-room`, `dining-room`, `bedroom`, `home-office`, `reading-corner`), 6 collections, 6 interior styles, 8 tactile materials, 5 room sets, 6 lookbook studies, 6 design journal essays, and 9 FAQ items.
- **Visual & spatial tooling:**
  - `FurnitureArt.tsx`: 25 original studio SVG silhouettes dynamically morphing fills/strokes per active finish swatch (`transition: fill 0.36s`), subtle lamp glow aura (`lamp-aura`), supporting Elevation and Close-Up gallery views.
  - **Architectural motion system (`styles/index.css`, `hooks/useReveal.ts`):** Above-the-fold hero staggered reveal + LCP-safe gentle frame settle (`hero-frame-settle`), progressive CSS `animation-timeline: scroll()` datum progress rail and `view()` interior parallax/window-open frames, below-the-fold IntersectionObserver staggered grid reveals (`[data-stagger]`), right-sliding `BagDrawer` (`dialog-drawer`), sliding nav underlines (`nav-underline`), tactile swatch/button lift (`swatch-chip`, `btn-lift`), accordion content fade, blueprint line-draw reveal, and active 2D planner selection pulse (`planner-selected-box`) — all safely disabled under `prefers-reduced-motion`.
  - `DimensionDiagram.tsx`: orthographic SVG schematic separating assembled furniture sizes from packaged delivery cartons.
  - `RoomFitChecker.tsx`: interactive PDP floor-fit checker with room width/depth inputs, walkway margin selector, 90° rotation and scale blueprint.
  - `Planner.tsx` (`/room-planner`): interactive 2D pointer-drag room planner with templates, 10 cm nudge buttons, 90° rotation, live boundary/collision evaluation (`evaluatePlannerLayout`), localStorage persistence, and add-room-to-bag.
- **Routes (`src/lib/router.ts`, hash-based):** `#/`, `#/shop`, `#/category/:slug`, `#/rooms`, `#/rooms/:slug`, `#/collections`, `#/collections/:slug`, `#/styles/:slug`, `#/materials`, `#/materials/:slug`, `#/product/:slug`, `#/lookbook`, `#/journal`, `#/journal/:slug`, `#/room-planner`, `#/compare`, `#/wishlist`, `#/search`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/about`.
- **Persistent State (`lib/shop.tsx`):** `forme-living:*` localStorage persistence with inline finish/config editing in Bag Drawer & Cart, promo codes (`FORME10`, `HOME5`), `dhaka`/`outside` Bangladesh demo delivery tiers, up-to-3 product compare (`Show differences only`), and simulated Bangladesh checkout (`FRM-DEMO-...`).
- **Known limitations:** Frontend demonstration only; sample pricing, stock, ratings, weights, and delivery tiers are illustrative content.
- **GitHub Pages path:** `/<repo>/forme-living/` (`dist-site/forme-living/`).

### 014 — DAILYDOSE (built 2026-12-07)

- **Design ID:** 014. **Project:** DAILYDOSE. **Folder:** `apps/dailydose/` (`@devengine/dailydose`). **Category:** E-commerce / Fresh Produce, Pantry & Everyday Grocery Essentials. Research is in `docs/research/dailydose.md`.
- **Brand identity:** Tagline “Good Things, Every Day.” Clean bright retail grounds (`#FFFFFF`, Warm Cream `#FAF8F0`, Soft Surface `#F3F5EF`, Soft Mint `#E6F1E2`) anchored by Botanical Green (`#174D38`), Deep Forest (`#103C2D`), Fresh Leaf (`#6DAB4C`), Bright Lime (`#C8E76A`), Citrus (`#F5D66B`), and Tomato Coral (`#E67C62` / AA ink `#B9482E`).
- **Typography:** Fraunces Variable for editorial display titles, Plus Jakarta Sans Variable & DM Sans Variable (`tabular-nums`) for clean UI hierarchy and numeric price alignment.
- **Catalogue (`src/data/catalog.ts`, `src/data/content.ts`):**
  - 51 distinct grocery and household products across 8 categories (`fruits` 6, `vegetables` 7, `dairy-eggs` 6, `bakery` 6, `meat-seafood` 6, `pantry-grains` 7, `snacks-beverages` 7, `household` 6), including normalized unit rates (`/ kg`, `/ L`, `/ 100 g`, `/ pc`) across pack/weight variants and inline card switching.
  - 8 curated collections, 8 shoppable recipes with serving scaling (`1–12` serves) and honest unlinked pantry notes, 6 customizable weekly grocery baskets (`/weekly-shop`), persistent shopping list with starter templates (`/shopping-list`), 4 editorial food stories, and 9 FAQ items.
- **Grocery-specific state & workflows (`lib/shop.tsx`, `lib/areas.ts`):**
  - Manual Bangladesh Dhaka delivery zone selector (`Dhanmondi`, `Banani`, `Gulshan`, `Mohammadpur`, `Mirpur`, `Uttara` + unsupported zone check) and future-relative delivery time windows (`Morning`, `Afternoon`, `Evening`, `Late Evening`).
  - Morphing card `Add` → inline `− N +` stepper synced with `dailydose:bag`; Save for Later, Wishlist, global order-level substitution default + per-item overrides + catalog substitute swap preview, promo codes (`DAILY10`, `FRESH5`), and non-transactional Bangladesh demo checkout (`bKash`, `Nagad`, `Card`, `Cash on Delivery` visual choices → `DD-DEMO-...` local confirmation).
- **Routes (`src/lib/router.ts`, hash-based):** `#/`, `#/shop`, `#/category/:slug`, `#/product/:slug`, `#/collections/:slug`, `#/recipes`, `#/recipes/:slug`, `#/weekly-shop`, `#/shopping-list`, `#/wishlist`, `#/search`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/about`.
- **Collection order:** `#011 VOLTÉ`, `#012 GLOSSÉ`, `#013 FORME LIVING`, `#014 DAILYDOSE`.
- **GitHub Pages path:** `/<repo>/dailydose/` (`dist-site/dailydose/`).

### 015 — PAW & CO. (built 2026-12-08)

- **Design ID:** 015. **Project:** PAW & CO. **Folder:** `apps/paw-and-co/` (`@devengine/paw-and-co`). **Category:** E-commerce / Pet Supplies & Lifestyle (Dogs & Cats). Research is in `docs/research/paw-and-co.md`.
- **Brand identity:** Tagline “Everything for Their Happiest Days.” Sunlit oat gallery architecture (`#FAF6EE` Warm Milk, `#FFFFFF` Crisp Gallery White, `#EFE8DA` Oat Well, `#FCE2D4` Apricot, `#DCE2FC` Sky Periwinkle) paired with bold Forest-Espresso (`#17211C`) contrast blocks (Size-Fit Studio band & footer), Vermilion Coral (`#FF6B4A` / `#D94E32` / AA ink `#B8381E`), Sunlit Marigold (`#F8C948`), Cobalt Periwinkle (`#6779E5` / `#3544B0`), and Pistachio Meadow (`#5F8D54` / `#2E5826`).
- **Typography & Layout Signature:** Self-hosted `Bricolage Grotesque Variable` display + `Outfit Variable` UI/numeric sans (`5.3.1`). Distinct 2-deck boutique header with inline pill search bar, 3-tile bento hero (`Everyday Essentials`, `Dog Store`, `Cat Store`), arch-framed visual aisle strip (`9` categories with Dog/Cat toggle), asymmetric species spotlight, dark contrast Size-Fit Studio (`Small`, `Medium`, `Large`, `One Size`), staggered capsule lookbook mosaic, and square gallery-padded `ProductCard`s. Note: `[data-reveal]` always renders at `opacity: 1` so sections never risk staying hidden on any browser.
- **100% Real Photography:** 64 verified open-licensed photographs (`10` editorial banners/moments + `54` individual product frames, sourced from Wikimedia Commons & Openverse and visually verified via contact sheets to reject brand logos, watermarks, engravings, and off-subject photos), locally encoded into responsive AVIF & WebP (`480w`/`960w` editorial + `og-image.jpg`; `360w`/`720w` products).
- **Catalogue (`src/data/catalog.ts`, `src/data/content.ts`):**
  - 54 fictional pet products across 9 aisles (`dog-food` 6, `cat-food` 6, `treats` 6, `toys` 6, `accessories` 6, `grooming` 6, `beds-home` 6, `travel` 6, `cat-litter` 6), complete with pack-weight/size/color variants, centimeter dimensions, material notes, care tips, and honest non-medical disclosures.
  - 7 curated collections (`good-dog-edit`, `happy-cat-edit`, `playful-days`, `cozy-home`, `daily-walk`, `little-care`, `essentials-edit`), 6 non-medical pet lifestyle journal stories, 4 fictional community pet stories, and 8 FAQs.
- **Pet-specific workflows (`lib/shop.tsx`, `lib/filters.ts`, `views/PetTools.tsx`, `views/Commerce.tsx`):**
  - Multi-pet local profile creator/switcher (`pawco:pets` localStorage; name, Dog/Cat, size band, general life stage, favorite category — zero medical fields) with one-click Home/Shop catalog filtering.
  - Guided 5-step rule-based Pet Finder (`#/pet-finder`) querying live catalog metadata and Size Measurement Guide (`#/size-guide`) with neck/chest/bed/carrier instructions.
  - Dhaka delivery zone estimator (`Dhanmondi`, `Banani`, `Gulshan`, `Mohammadpur`, `Mirpur`, `Uttara` + unsupported notice), promo codes (`PAW10`, `HAPPY5`), `Add` → inline `− Qty +` card morphing, variant editing inside quick-view/bag, Wishlist, Save for Later, and simulated checkout (`bKash`, `Nagad`, `Card`, `Cash on Delivery` visual choices → `PAW-DEMO-...` local confirmation).
- **Routes (`src/lib/router.ts`, hash-based):** `#/`, `#/shop`, `#/dogs`, `#/cats`, `#/category/:slug`, `#/product/:slug`, `#/collections/:slug`, `#/pet-profile`, `#/pet-finder`, `#/size-guide`, `#/journal`, `#/journal/:slug`, `#/search`, `#/wishlist`, `#/cart`, `#/checkout`, `#/order-confirmation`, `#/about`.
- **Collection order:** `#011 VOLTÉ`, `#012 GLOSSÉ`, `#013 FORME LIVING`, `#014 DAILYDOSE`, `#015 PAW & CO.`.
- **GitHub Pages path:** `/<repo>/paw-and-co/` (`dist-site/paw-and-co/`).

### 016 — STRIDE (built 2026-12-09)

- **Design ID:** 016. **Project:** STRIDE. **Folder:** `apps/stride/` (`@devengine/stride`). **Category:** E-commerce / Sneakers & Footwear (First release in the compact one-page e-commerce collection). Research is in `docs/research/stride.md`.
- **Brand identity:** Tagline “Every Step Makes a Statement.” Monochrome athletic contrast (`#111111` STRIDE Black, `#171717` Deep Charcoal, `#242424` Graphite, `#FFFFFF` Pure White, `#F6F5F1` Soft Off-White, `#F0EDE5` Pale Cream, `#DAD4C8` Muted Sand) anchored by `#FF5A24` Electric Orange (`#C2360C` AA ink on light grounds) and a diagonal dual-bar geometric emblem.
- **Typography:** Self-hosted `Sora Variable` display headings, `Inter Variable` UI & body copy, and `IBM Plex Mono` for SKUs (`STR-01`–`STR-12`), UK/EU sizes, and BDT (`৳`) figures (`5.3.0`).
- **One-Page Architecture (strictly 6 content sections + sticky nav + compact footer; zero extra page routes):** Hero Campaign (`EVERY STEP MAKES A STATEMENT.`), Shop by Collection (`Lifestyle` 4, `Running` 3, `Training` 2, `Court` 3), Featured Sneakers (`THE NEXT PAIR.` — `8` pairs shown initially w/ `"Show All 12 Pairs"` expansion & `New Drops Only` toggle), Editorial Sneaker Campaign (`BUILT FOR THE EVERYDAY.`), Why STRIDE (`4` principles), Newsletter (`STAY IN STEP.`) & dark compact Footer w/ FAQ & `<LicenceNotice />`.
- **Overlay Shopping & Footwear UX:** All shopping flows stay on the single page via accessible `<dialog>` overlays: 2-column `QuickViewModal` (zoomable multi-photo gallery, interactive colorway swatches, exposed `UK 6`–`UK 11` buttons with crossed-out `disabled` unavailable sizes & mandatory selection validation), illustrative `SizeGuideModal` (`UK` / `EU` / `cm` chart + measurement steps), live `SearchOverlay`, `WishlistDrawer` (`stride:wishlist:v1`), deduplicated `CartDrawer` (`stride:bag:v1`, `STRIDE10` & `STEP5` demo promo codes), and Bangladesh `CheckoutModal` (`bKash`, `Nagad`, `Card`, `Cash on Delivery` w/ zero card/PIN/OTP fields → `STR-DEMO-...` confirmation).
- **100% Real Photography:** 20 verified open-licensed sneaker photographs (`4` editorial scenes + `16` unique product & gallery angles sourced from Wikimedia Commons & Openverse and visually verified via contact sheets), encoded locally to high-sharpness Retina AVIF & WebP sets (`720w`/`1440w` editorial + `og-image.jpg`; `480w`/`960w` products).
- **Collection order:** `#011 VOLTÉ`, `#012 GLOSSÉ`, `#013 FORME LIVING`, `#014 DAILYDOSE`, `#015 PAW & CO.`, `#016 STRIDE`.
- **GitHub Pages path:** `/<repo>/stride/` (`dist-site/stride/`).

### 017 — ROAST & RITUAL (built 2026-12-09)

- **Identity:**
  - Design ID 017; project ROAST & RITUAL.
  - Folder `apps/roast-and-ritual/` (`@devengine/roast-and-ritual`); slug `roast-and-ritual`.
  - Category: E-commerce / Specialty Coffee (Compact One-Page).
  - Research: `docs/research/roast-and-ritual.md` (uniqueness matrix, coffee-brand notes, motion notes, name check).
- **Brand:**
  - Tagline: "Make Every Sip Matter."
  - Palette: espresso `#241812`, roasted `#39271E`, cream `#F7F1E8`, oat `#EDE3D5`, white `#FFFDF9`, dark surface `#19120F`, gold `#D4AB78` (on dark), copper ink `#8A5330` (text-safe copper on cream), muted text `#6B6058`.
  - Fonts: DM Serif Display (uppercase display), Manrope Variable (UI) and IBM Plex Mono (labels and prices).
  - Original bean-and-steam-ring mark.
- **Page structure** (6 content sections, no routes):
  1. Hero: "MAKE EVERY SIP MATTER."
  2. Shop by Collection: 3 photo tiles with counts that filter the grid.
  3. Shop grid: "FIND YOUR DAILY RITUAL."; 8 of 15 shown, then a "Show 7 more" button; collection chips and a live count.
  4. Brew Your Way: "YOUR BREW. YOUR MOMENT."; four ARIA tabs with roast, grind and ratio guidance and suggested products. The explore action filters the grid by brew method.
  5. Story: "GOOD COFFEE IS A FEELING."; three principles.
  6. Newsletter and footer: "STAY A LITTLE LONGER."; FAQ (`details`), `<LicenceNotice />` and the © line.
- **Catalogue:** 15 products in `src/data/catalog.ts`: 6 beans, 3 ground & instant, 6 brewing essentials.
  - Each pack or size option carries its own price.
  - Grinds per product: instant and gear have none; COLD BREW CLUB is coarse only.
  - 4-step roast meter, always with a text label.
  - Renamed after the name check: NIGHT SHIFT → LONG EVENING, DAILY GRIND → HOUSE GROUND.
- **Shop state:** `src/lib/shop.tsx`.
  - Bag lines are keyed by id + pack + grind. Prices are always read from the catalogue.
  - The bag (`roast-ritual:bag:v1`) and wishlist (`roast-ritual:wishlist:v1`) are validated when loaded.
  - A single dialog union drives quick view, search, wishlist, bag, checkout and menu.
- **Checkout:** Bangladesh checkout with bKash / Nagad / Card / Cash on Delivery as demo selections. It validates fields, including the BD mobile format, and prevents duplicate submits. It returns an `RR-DEMO-…` reference with an honesty notice. No card, OTP or PIN fields.
- **Motion:**
  - CSS only, no library.
  - The LCP-safe veil lifts off the hero photo, and the headline staggers in.
  - Scroll-timeline drift and parallax as progressive enhancement (`@supports`).
  - Staggered `[data-reveal]` (`--i`); the grid re-animates when a filter changes; the bag badge pulses.
  - Drawers and dialogs have enter and exit animations.
  - All of it is off under reduced motion.
- **Lessons for later apps:**
  - `Modal.tsx` scroll lock is now reference-counted. One dialog closing while the next opens (quick view → bag) must not unlock page scroll.
  - Unlayered component CSS (`.icon-btn { display: inline-grid }`) overrides Tailwind utilities such as `lg:hidden`. Hide such elements with a component media query.
  - An `sr-only` span inside a button adds a space to Chrome's accessible name. Use an `aria-label` that starts with the visible text instead.
  - Check glassware for printed brand marks (Hario) at 100% crop, not only on thumbnails.
- **Photography:** 36 Unsplash photos (Unsplash License), checked on contact sheets and credited in `ASSET_CREDITS.md#roast-and-ritual`. Alt text describes the photograph, not the fictional product.
- **Collection order:** `#011 VOLTÉ`, `#012 GLOSSÉ`, `#013 FORME LIVING`, `#014 DAILYDOSE`, `#015 PAW & CO.`, `#016 STRIDE`, `#017 ROAST & RITUAL`.
- **GitHub Pages path:** `/<repo>/roast-and-ritual/` (`dist-site/roast-and-ritual/`).

### 018 — NOTEFORM (built 2026-12-09)

- **Identity:**
  - Design ID 018; project NOTEFORM.
  - Folder `apps/noteform/` (`@devengine/noteform`); slug `noteform`.
  - Category: E-commerce / Stationery (Compact One-Page).
  - Research: `docs/research/noteform.md` (uniqueness matrix, stationery-brand notes, motion notes, name check).
- **Brand:**
  - Tagline: "Ideas Begin Here."
  - Palette: paper `#FCFBF8`, warm paper `#F4F0E8`, ink `#26272C`, graphite `#4D4F56`; pastel sheets lavender `#CFC4E8`, violet `#E9E2F3`, butter `#F2DE94`, peach `#F0C6AE`, sage `#C6D0BA`; coral `#E79583` (decorative only) with text-safe coral ink `#A4473A`; muted text darkened to `#66655F` for AA (`#77766F` large/decorative only).
  - Fonts: Fraunces Variable (display, italic accents), DM Sans Variable (UI) and IBM Plex Mono (labels, figures, prices).
  - Original folded-sheet mark and `NOTEform` wordmark. Art direction: ruled paper (rules + coral margin line, folder tabs, tape, pinned "Fig." cards).
- **Page structure** (6 content sections, no routes):
  1. Hero: "Ideas begin here."; a ruled sheet peels away above the hero photo.
  2. Shop by Collection: 4 folder-tabbed tiles with counts that filter the grid.
  3. Featured: "Make room for ideas."; 8 of 14 shown, then "Show 6 more"; folder-tab filters and a live count.
  4. Workspace: "Make space for what matters."; CTA filters to Desk Essentials.
  5. Sets and principles: three curated sets (combined sample price, View set dialog, Add set) and three principles (`#about`).
  6. Newsletter and footer: "Let ideas find you." (simulated); FAQ including a contact concept, `<LicenceNotice />` and the © line.
- **Catalogue:** 14 products in `src/data/catalog.ts` (4 notebooks, 3 planners, 3 writing tools, 4 desk essentials).
  - Option axes per product: format (Pocket/A6/A5/A4 etc., each priced), ruling, cover colour, planner layout, pen ink; `customizable` items get a cover personalisation preview (14 chars, allowed-character pattern).
  - Renamed after the name check: FIELD NOTES → POCKET TRIO, COLOR STUDY → TONE STUDY, PAPER CLIP → CLIP FORM, STUDIO PEN → DRAFT PEN (replacements not searched).
- **Shop state:** `src/lib/shop.tsx`.
  - Bag lines are keyed by id + format + ruling + colour + layout + ink + cover text, so identical configurations merge; `replace()` powers "Edit" from the bag. Prices are always read from the catalogue.
  - Bag (`noteform:bag:v1`) and wishlist (`noteform:wishlist:v1`) are validated on load.
  - One dialog union drives quick view, set view, search, wishlist, bag, checkout and menu.
- **Checkout:** Bangladesh demo checkout, bKash / Nagad / Card / Cash on Delivery as demo selections; validation incl. BD mobile format; duplicate-submit prevention; `NF-DEMO-…` reference with an honesty notice. No card, CVV, OTP or PIN fields.
- **Motion:** CSS only. Masked headline lines, LCP-safe hero peel, staggered `[data-reveal]`, clip-path wipe on workspace photos, scroll-timeline drift (`@supports`), card photo swap on hover, ruling page flip, badge pulse, dialog/drawer enter and exit. All off under reduced motion. Note: `memory.md` has no dedicated animation-reference section; guidance came from §3, the reference list and earlier lessons.
- **Lessons for later apps:**
  - Check every frame at **full size** for small printed marks (pen barrels, planner tabs, notebook corners, gift boxes). Six NOTEFORM frames passed thumbnails but failed at full size.
  - When a photo swap changes what is shown, change the product copy to match (WEEKFORM became a sewn planner; THE CREATIVE SET became clips + colour pencils).
  - `vite preview` must run with the same `GITHUB_PAGES`/`GITHUB_REPOSITORY` env as the build, or every asset 404s under the base path.
  - Playwright element screenshots of tall sections can show fixed/sticky elements mid-image and miss clip-path reveals; confirm with a viewport screenshot before "fixing" anything.
- **Photography:** 38 Unsplash photos (Unsplash License), checked on contact sheets and at full size, credited in `ASSET_CREDITS.md#noteform`. Alt text describes the photograph, not the fictional product.
- **Collection order:** `#011 VOLTÉ`, `#012 GLOSSÉ`, `#013 FORME LIVING`, `#014 DAILYDOSE`, `#015 PAW & CO.`, `#016 STRIDE`, `#017 ROAST & RITUAL`, `#018 NOTEFORM`.
- **GitHub Pages path:** `/<repo>/noteform/` (`dist-site/noteform/`).

### 019 — ROOTED (built 2026-12-09)

- **App:** `apps/rooted`; Pages base `/<repo>/rooted/`. Status: preview, order 19. Category: "E-commerce / Indoor Plants (Compact One-Page)". It is the fourth compact one-page store.
- **Brand:** "Bring Life Into Every Space."; a calm botanical boutique.
  - Colour: Forest `#234735` / Deep `#173A2B` on Ivory `#F8F6EF` / Cream `#F1EDE2`, with sage/leaf accents and terracotta for pet warnings only.
  - Type: Cormorant Garamond display, Manrope UI, DM Sans body. Inter was not added.
  - Motif: "arches and a soil line" (arched media, a thin rule things grow from). Wordmark: an italic doubled "OO" on a soil line, plus a seed-and-roots mark.
- **Structure (6 sections):** hero, collection tiles (filter the shop), featured shop with 8 cards and load-more, spaces (forest band; each idea tied to a light level), plant finder with RHS care primers, newsletter and footer. Overlays: quick view, search, wishlist, bag, checkout, menu.
- **Engineering:** NOTEFORM's store layer is reused (native `<dialog>` Modal, `useLatest`, `ShopProvider`, drawers, checkout, `useReveal`).
  - New `Config = { size, pot?, finish? }`, with pricing in pure helpers in `data/catalog.ts`. The ceramic-pot price is set per size; the finish appears only with a ceramic pot.
  - `lib/finder.ts` is a deterministic finder: hard rules for verified light, care comfort and budget, plus a soft score.
  - Storage keys `rooted:*`. Demo reference `RT-DEMO-…`. Delivery fee ৳120.
- **Botanical-honesty rule (reuse for any plant/food/health brief):** care fields are only filled from cited sources (RHS plant pages and RHS houseplant guides); otherwise `null` → the UI shows "Not verified" / "Not rated", and the finder never recommends on unverified light. Pet safety comes only from the exact ASPCA entry; otherwise the brief's "Pet suitability not verified…" text is shown.
- **Animation:** memory.md has no animation-reference list; the conventions here were followed (CSS-only, LCP-safe overlay, armed reveals, scroll-driven effects as enhancement, reduced motion). Motion is "grow from the soil line": a veil lift over the hero, an arch growing upward, a stem line-draw, clip-up reveals for the space photos, a finder step slide. There are no loops or particles.
- **Photos:** 34 Unsplash images. Every download resolved to free `images.unsplash.com`. The page licence line was confirmed for only 1 of 34 because of an HTTP 429 rate limit — **re-check before commercial use** (see ASSET_CREDITS).
- **Gotcha:** a `.line` class in the hero clashed with the reused bag `.line` styles and drew borders under the headline; the hero now uses `.hero__line`. Prefix section-specific classes when reusing the store CSS layer.
- **Verified:** lint, typecheck and Pages build pass. Preview smoke test passes 34/34 with no console or network errors. It covers images, filters, quick-view pricing, size/pot/finish in the bag, edit line, subtotal, checkout validation, `RT-DEMO`, finder matching, wishlist persistence, search, Escape, 320 px overflow, the mobile menu and reduced motion. Widths 320–2560 px were checked by script. No Lighthouse run.
- **Limits:** six species lack RHS light data; there was no name or trademark search; the nine references were studied as text only (Uiverse returned 403; Nicely Done is behind a login).

### 020 — SOLAIRE (built 2026-12-10)

- **App:** `apps/solaire`; Pages base `/<repo>/solaire/`. Status: preview, order 20. Category: "E-commerce / Eyewear (Compact One-Page)". It is the fifth compact one-page store.
- **Brand:** "See the World Differently."; a quiet, sunlit editorial eyewear shop.
  - Colour: Warm Ivory `#F8F6F0` / Natural White `#FFFDF9` grounds, Deep Black `#171717` / Soft Charcoal `#343331` ink, Sand `#E9E1D5` / Soft Grey `#E5E2DC` card grounds, Warm Taupe `#A79B8A`. Champagne Gold `#C5A879` and Muted Bronze `#8F7456` are used sparingly.
  - Type: DM Serif Display (mixed case with italic accents, unlike ROAST & RITUAL's uppercase) plus Inter Variable.
  - Motif: "solar horizon / lens aperture": an iris-open hero, a circle-reveal editorial, a round finder lens with a gold ring, a horizon rule. Deliberately **no arches**, so it does not echo ROOTED. Wordmark: "SOLAIRE" with a gold "A", plus a half-sun-on-horizon mark.
- **Structure (6 sections):** hero, shop-by-style slice accordion (filters the collection), collection SOL 01–14 with filters and sort, editorial, frame finder with a fit guide, newsletter and footer. Overlays: quick view, search, wishlist, bag, checkout, menu.
- **Engineering:** ROOTED's store layer is reused.
  - `Config = { frame, tint }`; bag line key `id|frame|tint`.
  - `lib/finder.ts` is deterministic: style +3, finish +2 (presets that frame colour), look +1, ties in catalogue order, top 3.
  - Storage keys `solaire:*`. Demo reference `SL-DEMO-…`. Illustrative shipping ৳150. Checkout fields: name, email, contact number, address; no payment fields.
- **Eyewear-honesty rule (reuse for any optical/health-adjacent brief):**
  - No UV, UV400, polarisation, impact, prescription or medical claims, and no protection badges. Tints are described as colour only, and the quick-view specs and FAQ say so.
  - The finder is never called AI and never asks for a face photo, camera or try-on.
  - Measurements are labelled illustrative. The fit guide explains how to read `52 □ 20 — 145` as an example only.
- **Animation:** memory.md has no animation-reference list; the conventions were followed (CSS-only, LCP-safe overlay, armed reveals, `view()` drift as enhancement, reduced motion). The hero iris is a radial mask on an overlay driven by `@property --ap`, so the photo is painted from the first frame.
- **Photos:** 23 Unsplash images. Every final photo page was read (via web-fetch sub-agents) and showed "Free to use under the Unsplash License". All resolved to free `images.unsplash.com`. Direct `curl` of Unsplash photo pages is blocked in this environment, so use a web-fetch agent; the `/download` redirect gives the image ID.
- **Brand-check lessons for eyewear photos:**
  - Sunglasses photos very often carry brand names on temples, lenses or cases. Inspect every candidate at 100% crop; eleven were rejected.
  - Also check the **uploader**: one candidate came from an eyewear retailer's brand account.
  - Avoid frames whose shape reads as a recognisable designer model.
- **Gotchas:**
  - **IntersectionObserver and clip-path:** `clip-path: circle(0%)` on the element the IntersectionObserver watches makes Chrome report it as not intersecting, so the reveal and the lazy image never fire. Observe the section and clip a child.
  - **`.icon-btn` vs `.hide-sm`:** `.icon-btn { display: inline-grid }` later in the cascade overrode `.hide-sm`. Use `.icon-btn.hide-sm` in the media rule.
  - **Headline line spans:** h1 lines in separate spans need a `{' '}` between them, or the accessible name runs words together ("WorldDifferently").
  - **SVG diagram labels:** keep them clear of the shapes; check at real size.
- **Verified:** lint, typecheck and Pages build pass. Preview smoke test passes 60/60 with no console errors and no external requests. It covers SEO, claims, not-AI wording, filters and sort, quick-view config into the bag, edit, checkout validation and the exact demo message, no card fields, wishlist, search, Escape, the finder and restart, the fit guide, newsletter, contact, licence, images, 320 px, the mobile menu and quick view, and reduced motion. Widths 320–2560 px were checked by script. No Lighthouse run.
- **Limits:** there was no name or trademark search for "SOLAIRE"; the nine references were studied as text only (Uiverse returned 403; Nicely Done is behind a login); there was no manual screen-reader pass.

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
