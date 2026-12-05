# Architecture

## Goals

- Many **independent** landing-page products in one repository.
- One change, dependency upgrade or broken build in a design never affects another design.
- Every design is a static site that GitHub Pages can host, and every design has its own preview URL.
- No fake results: builds fail loudly. A broken or misconfigured design is never silently left out.

## Repository boundaries

```text
apps/<slug>/           deployable landing pages (one Vite app each)
packages/              shared TOOLING only
  typescript-config/   tsconfig presets (base, vite-react, vite-node)
  eslint-config/       ESLint flat config for Vite + React + TS
templates/             copyable starters — workspace members, never deployed
scripts/               app discovery, Pages build/assembly, preview server, scaffolder
docs/                  architecture, reference audit, per-design research
.github/workflows/     ci.yml (verify) and deploy-pages.yml (publish)
```

**Deliberately not shared:** UI components, design tokens, fonts and animation code. Each design's visual identity is part of what DevEngine sells, so it lives entirely inside `apps/<slug>/`. A shared package needs a concrete tooling reason. "Two designs both have a button" is not a reason.

| Concern | Owner |
|---|---|
| Landing-page source, assets and static demo builds | this repository |
| Product listings, accounts, payments, orders, reviews, license entitlements, delivery of paid source | the separate DevEngine marketplace |

Public demo builds and `design.config.json` must never contain private download links, paid-source URLs or secrets.

## Toolchain

| Tool | Version (Dec 2026) | Notes |
|---|---|---|
| Node.js | 26 (`.nvmrc`), engines `>=22.12` | Vite 8 requires `^20.19 \|\| >=22.12` |
| pnpm | 12.26.0 (`packageManager`) | one root `pnpm-lock.yaml` |
| Turborepo | 2.11 | task graph and caching for `build`, `lint`, `typecheck` |
| Vite | 8.4 | `@vitejs/plugin-react` 6 |
| React | 19.3 | |
| Tailwind CSS | 4.3 via `@tailwindcss/vite` | tokens defined per app with `@theme` |
| TypeScript | **6.0.3** (pinned) | TS 7.0 is the npm `latest`, but `typescript-eslint` 8.74 supports only `<6.1`. Upgrade once typescript-eslint supports TS 7. |
| ESLint | 10 (flat config) | `typescript-eslint`, `react-hooks`, `react-refresh` |

Dependency versions are pinned exactly per app, so one app's upgrade cannot change another's build.

## App isolation

- Each app has its own `package.json` (`@devengine/<slug>`), dependencies, `vite.config.ts`, `design.config.json`, assets and README.
- Each app builds to its own `apps/<slug>/dist/`.
- Turborepo runs builds in separate processes. Its `build` task declares `GITHUB_PAGES` and `GITHUB_REPOSITORY` as env inputs, so local builds and Pages builds never share a cache entry.
- `build-pages.mjs` copies each `dist/` into its own `dist-site/<slug>/` and refuses to overwrite an existing target.

### App discovery rules (`scripts/lib/apps.mjs`)

| Folder under `apps/` | Result |
|---|---|
| starts with `.` or `_` | skipped (hidden or private work-in-progress) |
| no `package.json` | skipped with a notice |
| has `package.json` but is missing a `build` script, `vite.config.*`, `index.html` or a valid `design.config.json` | **build fails** with a list of problems |
| `design.config.json` slug ≠ folder name, slug not kebab-case, or duplicate slug/package name | **build fails** |

Required `design.config.json` fields: `slug`, `title`, `description`, `category`, `status` (strings) and `tags`, `technologies` (string arrays). The optional `order` (number) controls catalog ordering. Numbers are never part of a slug.

## GitHub Pages: one site, many paths

A repository has **one** GitHub Pages site. So instead of N deployments, the pipeline publishes one combined artifact:

```text
dist-site/
├── index.html        internal preview catalog (empty-state page when there are no apps)
├── catalog.json      machine-readable list of published designs
├── 404.html          fallback page
├── .nojekyll
└── <slug>/           each app's dist/ output
```

URL shape: `https://<OWNER>.github.io/<repo>/` for the catalog and `https://<OWNER>.github.io/<repo>/<slug>/` for each design.

### Base paths

Every app is served from a sub-path, so Vite's `base` must match:

| Mode | `base` |
|---|---|
| `vite dev`, plain `vite build` | `/` |
| Pages build (`GITHUB_PAGES=true`) | `/<repo>/<slug>/` |
| Pages build for a `<owner>.github.io` repo | `/<slug>/` |

- `<repo>` comes from `GITHUB_REPOSITORY` (the part after the slash), falling back to `dev-engine-landing-pages`. `<slug>` comes from `design.config.json`. The owner name is never hardcoded.
- In code, never write `/images/x.png`. Import assets (`import url from './x.webp'`), or use `asset('x.png')` from `src/lib/asset.ts`, which prefixes `import.meta.env.BASE_URL`.
- `build-pages.mjs` **checks** every built `index.html`. Any local `src`/`href` outside `/<repo>/<slug>/` fails the build.

### Routing

Designs are single-page by default, with anchor navigation and no router. If a design truly needs routes, prefer hash routing; a history router works only with a `basename` of `import.meta.env.BASE_URL`, and deep links on Pages need a 404 fallback strategy. Test direct refresh on the deployed URL.

## Build and deploy flow

```text
pnpm build:pages
  ├─ discover + validate apps/*                     (fail on bad config)
  ├─ turbo run build --filter <each app>  GITHUB_PAGES=true
  ├─ verify each dist/index.html uses /<repo>/<slug>/ (fail on wrong base)
  ├─ rm -rf dist-site (path-checked), copy dist → dist-site/<slug>/
  └─ write index.html, catalog.json, 404.html, .nojekyll; verify required files
```

- **`ci.yml`** runs on PRs, pushes to `main` and manual dispatch: frozen install → lint → typecheck → build → `build:pages`. It has read-only permissions and never deploys.
- **`deploy-pages.yml`** runs on pushes to `main` and manual dispatch. Its `build` job runs `configure-pages` and `build:pages`, then uploads `dist-site/` with `include-hidden-files: true` so `.nojekyll` is kept. Its `deploy` job has only `pages: write` + `id-token: write` and uses the `github-pages` environment. The `pages` concurrency group (no cancel) stops an older run from overwriting a newer one. The published URL is written to the job summary.
- Action versions were checked against their GitHub releases on 2026-12-05: `actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`.

## Known limitations and risks

1. **Visibility:** GitHub Free needs a **public** repo for Pages, which exposes the source code DevEngine plans to sell. Pro/Team/Enterprise can publish from a private repo, but the site itself is still public.
2. **Pages usage policy:** GitHub says Pages is not intended as free hosting for an online business, e-commerce, or a site mainly for commercial transactions or SaaS. Marketplace demo previews may fall under this. The owner must review GitHub's current terms. Keep demos non-transactional: no payments, accounts or personal-data collection.
3. **Limits** (per GitHub docs, which may change): 1 GB published site, soft 100 GB/month bandwidth, 10-minute deployment timeout. Optimize media and keep large binaries out of Git.
4. Every design is rebuilt on each deploy. Turbo caching helps locally; CI has no remote cache. Revisit with Turbo remote caching or affected-only builds if the build time grows.
5. All designs share one origin (`<owner>.github.io`), so `localStorage` and cookies are shared across them. Namespace any storage keys by slug.
