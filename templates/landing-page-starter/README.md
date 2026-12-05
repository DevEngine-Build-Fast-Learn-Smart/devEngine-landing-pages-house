# Landing Page Starter (template — not deployed)

A minimal Vite + React + TypeScript + Tailwind CSS v4 page shell. It is the starting point for every DevEngine landing page.
It is a workspace member, so CI lints, typechecks and builds it. It is **never** published, because `build-pages.mjs` only reads `apps/`.

## Use it

From the repo root:

```bash
pnpm new:app <slug> "Display Title"
pnpm install
```

The scaffolder copies this folder to `apps/<slug>` (without `node_modules`/`dist`). It then sets the package name and `design.config.json`, and creates `docs/research/<slug>.md`.

To copy by hand instead, copy the folder, then edit `package.json` → `name: "@devengine/<slug>"` and `design.config.json` → `slug: "<slug>"`. The slug must match the folder name.

## What's inside

```text
src/
  main.tsx                 entry
  App.tsx                  page composition
  components/              site chrome (header with working mobile menu, footer)
  sections/                page sections (hero, principles grid, FAQ with <details>)
  hooks/usePrefersReducedMotion.ts
  lib/asset.ts             base-path-safe URLs for public/ files
  styles/index.css         Tailwind import, @theme tokens, base/a11y styles
public/favicon.svg
design.config.json         catalog metadata
vite.config.ts             base path: "/" locally, "/<repo>/<slug>/" when GITHUB_PAGES=true
```

## Baseline it gives you

- Skip link, visible focus rings, semantic landmarks, 44px touch targets
- A working mobile menu (closes on Escape and on resize to desktop)
- A CSS reveal animation that turns off under `prefers-reduced-motion`
- Responsive shell (`.shell`) tested at 360px and 768px with no horizontal overflow

**Replace everything visual.** The tokens, copy and sections are placeholders so the starter renders. They are not a house style. Each design defines its own typography, palette, layout and motion.

## Commands

```bash
pnpm --filter @devengine/landing-page-starter dev
pnpm --filter @devengine/landing-page-starter build
pnpm --filter @devengine/landing-page-starter lint
pnpm --filter @devengine/landing-page-starter typecheck
```
