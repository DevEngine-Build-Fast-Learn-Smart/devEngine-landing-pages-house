# apps/

Each folder in `apps/` is **one independently built and deployed landing page**.

## Naming

- Folder name = `design.config.json` `slug` = URL path segment. The build fails if they differ.
- Use lowercase-kebab-case: `teamly`, `northstar`, `luxe-studio`.
- No numeric prefixes (`01-teamly`). For catalog ordering, use the optional `"order"` number in `design.config.json`.
- Package name: `@devengine/<slug>`.
- Treat a slug as permanent once it has been deployed, because the slug is the public URL.

## Isolation rules

- An app owns its source, styles, fonts, images, 3D models, animations, metadata and **direct dependencies**. Never import from another app.
- Shared code is limited to tooling config (`@devengine/eslint-config`, `@devengine/typescript-config`). Visual components are not shared.
- Add a library (Motion, GSAP, Three.js/R3F, Lottie, …) only to the app that needs it.
- Reference assets through imports or `asset()` (`src/lib/asset.ts`), never as `/root/absolute/paths`.
- Namespace any `localStorage` or cookie keys with the slug. All designs share one origin on GitHub Pages.

## Required files

| File | Purpose |
|---|---|
| `package.json` | name `@devengine/<slug>`, with `build`, `lint`, `typecheck` scripts |
| `vite.config.ts` | derives `base` from `design.config.json` + `GITHUB_PAGES`/`GITHUB_REPOSITORY` |
| `index.html` | Vite entry |
| `design.config.json` | catalog/marketplace metadata (slug, title, description, category, tags, technologies, status) |
| `README.md` | links to `docs/research/<slug>.md` and lists asset credits |

## Discovery

`scripts/build-pages.mjs` publishes every folder here that has a `package.json`.

- An incomplete app makes the build **fail**. It is never silently skipped.
- To keep an unfinished experiment out of the build, prefix its folder with `_` (e.g. `_scratch`). Folders without a `package.json` are also ignored.

Create a new app with `pnpm new:app <slug>`.
