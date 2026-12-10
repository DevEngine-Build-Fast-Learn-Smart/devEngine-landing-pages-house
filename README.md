# DevEngine Landing Pages

The source library for DevEngine's landing-page designs. Every design is an independent static **Vite + React + TypeScript + Tailwind** app in `apps/<slug>/`. All designs are published together to **GitHub Pages**, each at its own path, behind an internal preview catalog.

> Read [`memory.md`](./memory.md) before working in this repo. It is the project contract.
> AI coding agents also follow [`CLAUDE.md`](./CLAUDE.md), the per-task checklist.
> Architecture details: [`docs/architecture.md`](./docs/architecture.md). Reference audit: [`docs/reference-audit.md`](./docs/reference-audit.md).

## Live designs

Published with GitHub Pages from [DevEngine-Build-Fast-Learn-Smart/devEngine-landing-pages-house](https://github.com/DevEngine-Build-Fast-Learn-Smart/devEngine-landing-pages-house).

| # | Design | Category | Live preview |
|---|---|---|---|
| 001 | **FORMA Atelier** | Architecture / Luxury | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/forma-atelier/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/forma-atelier/) |
| 002 | **NEXORA AI** | AI SaaS | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/nexora-ai/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/nexora-ai/) |
| 003 | **VELORA** | Luxury Fashion / E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/velora/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/velora/) |
| 004 | **MONOGRAPH** | Creative Agency / Portfolio | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/monograph/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/monograph/) |
| 005 | **AEROLUX** | Luxury Travel / Hospitality | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/aerolux/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/aerolux/) |
| 006 | **AURUM** | Fintech / Digital Banking | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/aurum/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/aurum/) |
| 007 | **SAVORÉ** | Fine Dining / Restaurant | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/savore/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/savore/) |
| 008 | **PULSEFORM** | Fitness / Wellness | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/pulseform/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/pulseform/) |
| 009 | **VESTORA** | Real Estate / Property Development | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/vestora/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/vestora/) |
| 010 | **LUMORA** | EdTech / Online Learning | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/lumora/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/lumora/) |
| 011 | **VOLTÉ** | E-commerce / Consumer Electronics | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/volte/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/volte/) |
| 012 | **GLOSSÉ** | E-commerce / Premium Beauty | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/glosse/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/glosse/) |
| 013 | **FORME LIVING** | Furniture / Interior E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/forme-living/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/forme-living/) |
| 014 | **DAILYDOSE** | Grocery / Fresh Produce E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/dailydose/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/dailydose/) |
| 015 | **PAW & CO.** | Pet Supplies / Pet Lifestyle E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/paw-and-co/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/paw-and-co/) |
| 016 | **STRIDE** | Sneakers / Compact One-Page E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/stride/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/stride/) |
| 017 | **ROAST & RITUAL** | Specialty Coffee / Compact One-Page E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/roast-and-ritual/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/roast-and-ritual/) |
| 018 | **NOTEFORM** | Stationery / Compact One-Page E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/noteform/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/noteform/) |
| 019 | **ROOTED** | Indoor Plants / Compact One-Page E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/rooted/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/rooted/) |
| 020 | **SOLAIRE** | Eyewear / Compact One-Page E-commerce | [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/solaire/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/solaire/) |

- **Catalog of all designs:** [https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/)
- **Purchase a design:** [devenginehq.com/landing-page-designs](https://www.devenginehq.com/landing-page-designs)
- **Licensing inquiries:** [devenginehq.com/home#contact](https://www.devenginehq.com/home#contact)

## Requirements

- Node.js **≥ 22.12** (CI uses 26; see `.nvmrc`)
- pnpm **12.26.0** (pinned via `packageManager`). Install it with `npm i -g pnpm@12.26.0` or Corepack.

## Setup

```bash
pnpm install
```

## Everyday commands (repo root)

| Command | What it does |
|---|---|
| `pnpm new:app <slug> ["Title"]` | Scaffold `apps/<slug>` from the starter, plus `docs/research/<slug>.md` |
| `pnpm --filter @devengine/<slug> dev` | Run one design locally at `http://localhost:5173/` |
| `pnpm lint` / `pnpm typecheck` / `pnpm build` | Run the task across all apps (and the starter) via Turborepo |
| `pnpm check` | lint + typecheck + build together |
| `pnpm build:pages` | Build every app with its Pages base path and assemble `dist-site/` |
| `pnpm preview:pages` | Serve `dist-site/` at `http://localhost:4173/dev-engine-landing-pages/`, the same paths GitHub Pages uses |

To try the starter itself: `pnpm --filter @devengine/landing-page-starter dev`.

## Adding a new landing page

1. Read `memory.md`.
2. `pnpm new:app <slug>`. Slugs are lowercase-kebab-case and don't start with a number.
3. `pnpm install`.
4. Complete `docs/research/<slug>.md` **before designing**: review all nine references, build the reference matrix and write an original art direction.
5. Fill in `apps/<slug>/design.config.json` truthfully.
6. Replace the starter sections with the original design.
7. Verify: `pnpm --filter @devengine/<slug> lint typecheck build`, then `pnpm build:pages && pnpm preview:pages`. Check at mobile, tablet and desktop widths.

## Deployment (GitHub Pages)

`.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`, and can also be started manually. `.github/workflows/ci.yml` checks PRs and never deploys.

**One-time manual setup:**

1. Create the GitHub repository and push this repo's `main` branch. The live repository is `DevEngine-Build-Fast-Learn-Smart/devEngine-landing-pages-house`; base paths follow the repository name automatically.
2. **Decide on visibility first.** GitHub Free requires a public repo for Pages, which exposes the source code. Paid plans (Pro/Team/Enterprise) can publish from a private repo, but the published site is always public.
3. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Push to `main`, or run **Actions → Deploy GitHub Pages → Run workflow**.
5. Open the run, confirm both jobs succeeded and use the URL in the job summary.

Expected URLs (once deployed):

- Catalog: `https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/`
- Design: `https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/<slug>/`

Locally, `pnpm preview:pages` uses the fallback path `/dev-engine-landing-pages/`.

> ⚠️ **Commercial-use caveat.** GitHub's Pages policy says Pages is not intended as free hosting for an online business, e-commerce, or sites mainly for commercial transactions or SaaS. These designs are previews for a commercial marketplace. Review GitHub's current terms before relying on Pages for this. Demos must stay non-transactional: no payments, logins or personal-data collection.

## Repository layout

```text
apps/                     deployable landing pages (20 designs)
packages/eslint-config    shared ESLint flat config
packages/typescript-config shared tsconfig presets
templates/landing-page-starter  copyable starter (never deployed)
scripts/                  build-pages, preview-pages, new-app
docs/                     architecture, reference audit, research/
.github/workflows/        ci.yml, deploy-pages.yml
```
