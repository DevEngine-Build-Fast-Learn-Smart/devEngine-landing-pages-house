# MASTER PROMPT — Build the DevEngine Landing Pages Monorepo Foundation

You are acting as a **staff-level frontend architect, creative director, design researcher, build engineer and DevOps engineer**. Your job is to establish a production-minded foundation for DevEngine's landing-page design library in the repository already open in VS Code.

The current local workspace/repository folder is named:

`dev-engine-landing-pages`

The owner wants one central GitHub repository containing many independently developed landing-page designs. These designs will be researched, created, showcased as live previews and eventually offered through the separate DevEngine marketplace.

## CRITICAL: READ THE PROJECT MEMORY FIRST

1. Your very first project action must be to locate and read `memory.md` at the repository root, from beginning to end.
2. Also read the existing root `README.md`, repository package files and any existing architecture/research notes.
3. Treat `memory.md` as the durable project contract. Follow it throughout this task and every future task in this repository.
4. If `memory.md` is missing, create it from the project rules in this prompt before doing other implementation work. Do not silently skip project memory.
5. At the start of future landing-page tasks, read `memory.md` again, then follow its reference-research workflow.

## 1. FIRST: INSPECT, DO NOT DESTROY

Before editing:

- Confirm the current working directory is the existing `dev-engine-landing-pages` workspace. Do not create a second nested repository folder.
- Inspect the complete current folder tree (at least a few levels), `git status`, current branch, existing remotes if available, current Node.js/pnpm versions and all package/config files.
- Identify whether this folder is already a Git repository and whether it contains user-authored work.
- Preserve existing files, code, assets, uncommitted changes and repository history.
- Do not run `git reset --hard`, `git clean -fd`, broad deletion commands, force-push, overwrite user files, change repository visibility or alter remotes without explicit permission.
- If a desired file already exists, inspect and extend it rather than replacing it blindly.
- Do not ask the user questions for non-blocking details. Use the decisions in `memory.md` and record assumptions.

## 2. RESEARCH THE PROVIDED REFERENCE WEBSITES

These sites are part of the permanent DevEngine design-research workflow. During this setup task, visit all nine URLs if browsing is available, understand their distinct purpose, and record an initial reference audit. For every future design task, revisit these references where accessible and inspect the most relevant subpages/categories. Do not claim to have visited or inspected a site if it was inaccessible.

1. 21st.dev — https://21st.dev/
   - React UI components, animated heroes, shaders, backgrounds, cards, navigation, forms, galleries and 3D component patterns.
2. Uilora product launch on UIComet — https://launches.uicomet.com/products/uilora-bc1Uu
   - Product positioning, feature framing, concise value propositions and launch/listing presentation.
3. Uilora templates — https://www.uilora.com/get-started/web/templates
   - Full landing-page templates, hero sections, startup/SaaS/agency layouts, backgrounds, navigation, footers, forms, cards, bento grids, galleries and media.
4. ForgeGUI — https://forgegui.com/create
   - Prompt-based creative-asset workflows, reference-guided styles, thumbnails, icons and 3D/game assets such as PNG/GLB exports. Verify commercial usage rights for any generated/downloaded asset.
5. Uiverse — https://uiverse.io/
   - Community-made UI elements and micro-interactions; examples may be available in HTML/CSS, Tailwind, React and Figma. Check each individual asset's license and attribution rules before reuse.
6. SceneAI — https://sceneai.art/
   - UI prompt inspiration, web sections, animated landing-page directions, gradients and backgrounds.
7. Kexsio websites — https://kexsio.com/websites
   - Complete website-template references, preview conventions and categories such as portfolio, agency, e-commerce, travel, health, finance, 3D/interactive, dashboard and architecture.
8. Design Spells — https://designspells.com/
   - Interaction inspiration: animation, motion, transitions, 3D, buttons, easter eggs, skeuomorphic treatments, mobile and desktop behaviors.
9. Nicelydone screens — https://nicelydone.club/library/screens
   - Real product UI/UX screen references. The library may require sign-in. Never bypass authentication; record the access limitation and use only publicly accessible material or user-provided screenshots.

### Research rules

- Use the references as separate specialist inputs, not as nine websites to clone.
- During setup, create `docs/reference-audit.md` with: URL, date checked, access status, what the source is useful for, useful categories observed and any limitations.
- Do not fabricate research notes. If a site blocks access, is unavailable, or only exposes partial content, record that fact.
- For every future landing page, create `docs/research/<slug>.md`. Include the design brief, audience, conversion goal, reference matrix, observations, original art direction, motion plan, asset plan, responsive plan and licensing/attribution notes.
- For every new design, visit the full reference list first where accessible, then deep-dive into the most relevant specific components, templates, interaction examples and screens.
- Before implementation, write a short original design direction so the work does not become a random collage of copied components.
- Never copy a site's full visual identity, exact layout, proprietary source code, copywriting, illustrations, photos, logos, prompts or distinctive branded assets. Translate the underlying design principles into an original DevEngine design.
- Respect terms of service, copyright, individual open-source licenses and attribution requirements.

## 3. ARCHITECTURE DECISION — ONE MONOREPO, MANY STATIC APPS

Implement a monorepo with this default stack:

- pnpm workspaces and one root `pnpm-lock.yaml`.
- Turborepo for build/lint/typecheck orchestration and caching, if it remains compatible with the workspace and adds practical value.
- Each landing page is its own Vite + React + TypeScript static application under `apps/<slug>/`.
- Tailwind CSS for utility styling, with app-specific CSS variables and component styling.
- Keep each application's dependencies in its own `package.json`; do not make all designs depend on every library.
- Use CSS animation first. Use Motion/Framer Motion, GSAP, Three.js/React Three Fiber, Lottie or other libraries only when a design needs them and after checking current package documentation.
- Do not use server-rendered Next.js features, API routes, server actions or server-only dependencies for the GitHub Pages apps.
- Do not force all designs to share the same visual components. Share build/tooling configuration where useful, but preserve independent art direction.

The intended high-level repository layout is:

```text
dev-engine-landing-pages/
├── apps/
│   ├── <design-slug>/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── sections/
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   ├── styles/
│   │   │   └── main.tsx
│   │   ├── public/
│   │   ├── design.config.json
│   │   ├── package.json
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── README.md
│   └── README.md
├── packages/
│   ├── eslint-config/
│   └── typescript-config/
├── templates/
│   └── landing-page-starter/
├── scripts/
│   └── build-pages.mjs
├── docs/
│   ├── reference-audit.md
│   ├── architecture.md
│   └── research/
├── .github/workflows/
│   ├── ci.yml
│   └── deploy-pages.yml
├── memory.md
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
├── .gitignore
└── README.md
```

The folder tree is a target, not a reason to delete or reorganize existing work. Adapt it carefully to the actual repository state.

### Application isolation

Each app must be independently runnable and buildable. For example:

- `apps/teamly` → `@devengine/teamly`
- `apps/northstar` → `@devengine/northstar`
- `apps/framelio` → `@devengine/framelio`

Use stable URL-safe slugs. Avoid numbered names as identity. Numbering is for catalog ordering only.

Each app owns its source code, sections, styles, images, fonts, animations, metadata and direct dependencies. One app's design or dependency change must not break another app. A shared dependency/config package is allowed only where justified.

Create `templates/landing-page-starter/` as a copyable but non-deployed starter application. It should show a minimal, clean Vite + React + TypeScript + Tailwind structure, app-specific Vite configuration, responsive page shell, README and `design.config.json` example. Do not include the template in the deployable `apps/*` workspace glob unless there is a concrete reason.

If there are no actual apps yet, make the infrastructure handle that state gracefully. Do not invent five finished landing pages as part of this setup task. The build script should produce a small informative preview catalog even when no app has been added yet.

## 4. CRITICAL DEPLOYMENT DECISION — GITHUB PAGES, NOT VERCEL

The user explicitly wants the first stage deployed through GitHub Pages. Do not configure Vercel, custom domains or another hosting provider.

### Understand the one-site-per-repository model

A repository has one GitHub Pages project site. Therefore the correct monorepo strategy is:

- Keep all app source folders under `apps/`.
- Build every deployable app into its own `dist/` directory.
- Assemble one combined static output directory named `dist-site/`.
- Copy each built app into `dist-site/<slug>/`.
- Add a `dist-site/index.html` preview catalog/index linking to each app.
- Add `dist-site/.nojekyll` when appropriate.
- Publish the complete `dist-site/` directory as one Pages artifact using the official GitHub Pages Actions.

Expected output:

```text
dist-site/
├── index.html
├── .nojekyll
├── teamly/
│   ├── index.html
│   └── assets/...
├── northstar/
│   ├── index.html
│   └── assets/...
└── <other-slugs>/
    ├── index.html
    └── assets/...
```

Expected URL shape:

- `https://<OWNER>.github.io/dev-engine-landing-pages/`
- `https://<OWNER>.github.io/dev-engine-landing-pages/teamly/`
- `https://<OWNER>.github.io/dev-engine-landing-pages/northstar/`

Do not promise URLs until the repository owner and successful deployment are known.

### Vite base path correctness

This is a required engineering detail, not an optional polish task.

For a GitHub Pages project site, each Vite app must be built with a base path:

`/<repository-name>/<app-slug>/`

For local development, use `/`.

Use environment-aware Vite configuration. Derive:

- repository name from `GITHUB_REPOSITORY` in GitHub Actions (the suffix after the slash), with a safe local fallback of `dev-engine-landing-pages`;
- slug from the app's `design.config.json` or package metadata;
- Pages mode from an explicit environment variable such as `GITHUB_PAGES=true`.

Do not hardcode the GitHub account name. Do not write root-absolute image links such as `/assets/image.png`. Use `import.meta.env.BASE_URL`, relative asset imports, or Vite's supported asset handling.

If a client-side router is not necessary, do not add one. If one is necessary, configure its basename based on `import.meta.env.BASE_URL` and test direct refresh/deep links on GitHub Pages. Consider hash routing if it is the simplest reliable static-hosting choice.

### Build/assembly script

Create a root script such as `scripts/build-pages.mjs` that:

1. Discovers actual deployable apps under `apps/` (a folder is deployable only if it has a valid `package.json` and the expected build script/config).
2. Excludes templates, hidden folders and non-app folders.
3. Sets `GITHUB_PAGES=true` for Pages builds and preserves the actual `GITHUB_REPOSITORY` in CI.
4. Builds each app independently using the workspace task runner.
5. Fails with a readable error if an app fails to build; never silently publish an incomplete design.
6. Creates/cleans only the generated `dist-site/` directory after checking the path is safe.
7. Copies each app's `dist/` contents into `dist-site/<slug>/` without overwriting sibling output.
8. Reads each app's `design.config.json` and creates a small, accessible catalog page with app title, category and link.
9. Generates a useful empty-state catalog when there are no deployable apps.
10. Writes `.nojekyll` and any required static-hosting files.
11. Exits non-zero if output files are missing or app slugs collide.

Do not store generated `dist` or `dist-site` output in Git.

## 5. GITHUB ACTIONS AND CI/CD

Create a reliable GitHub Actions pipeline using current official documentation. Do not blindly copy outdated workflow versions; verify the currently supported action versions when implementing.

### `ci.yml`

- Trigger for pull requests and relevant pushes.
- Install with the committed pnpm lockfile using a frozen install.
- Run lint, typecheck and build checks for all applicable apps.
- Do not deploy production from pull requests.
- Produce readable failures and keep checks reproducible.

### `deploy-pages.yml`

- Trigger on pushes to the chosen production branch (normally `main`) and `workflow_dispatch`.
- Use least-privilege permissions. The Pages deployment job needs `pages: write` and `id-token: write`; source checkout needs `contents: read`.
- Set up Node and pnpm versions consistently with the repository's `packageManager` field and lockfile.
- Install dependencies with a frozen lockfile.
- Run the root Pages build/assembly script.
- Upload `dist-site/` as the Pages artifact.
- Deploy using the official Pages configure/upload/deploy actions.
- Use the `github-pages` environment and expose the resulting page URL in the workflow summary where supported.
- Use a concurrency group so an older in-progress Pages deployment does not overwrite a newer deployment.
- Never add personal access tokens or service secrets when the standard `GITHUB_TOKEN`/OIDC workflow is sufficient.

Document the manual GitHub setup required after the workflow is committed:

1. Push the repository to GitHub and confirm its owner/repository name.
2. Check repository visibility and plan eligibility before enabling Pages.
3. Go to Settings → Pages and select **GitHub Actions** as the source.
4. Run the workflow or push to the production branch.
5. Inspect the Actions run and verify the final published URL.

### Visibility and commercial-use caveats — must be surfaced

- GitHub Free requires a public repository for Pages. Pro/Team/Enterprise plans can support Pages from private source repositories. A private source repository on an eligible plan still produces a publicly accessible Pages site.
- A public repository exposes the source code, which may be unsuitable for commercial templates sold by DevEngine.
- GitHub Pages usage policy restricts using it as free web hosting for an online business, e-commerce site, or a site primarily facilitating commercial transactions or providing SaaS. These designs are product previews connected to a commercial marketplace, so do not assume permanent commercial hosting is definitely allowed. Record this as a policy risk and tell the user to review current GitHub terms before relying on Pages for that purpose.
- Do not add real payments, checkout, user accounts, passwords, personal data collection or actual SaaS operations to Pages demos.
- Do not switch providers automatically. The user selected GitHub Pages for now; explain the limitation and wait for an explicit hosting change if the use case becomes incompatible.

## 6. DESIGN RESEARCH AND ORIGINALITY PROCESS FOR FUTURE DESIGNS

This setup task should create the research framework, not manufacture a batch of finished templates.

For every future request to create a landing page:

1. Read `memory.md` and relevant existing design/research notes.
2. Visit all nine reference websites where accessible.
3. Inspect the most relevant subpages, component categories and motion examples for that design category.
4. Identify the target audience, user problem and conversion action from the brief.
5. Produce an original design concept and a brief reference-to-implementation matrix.
6. Create a unique app folder under `apps/<slug>/` from the starter template.
7. Implement the complete responsive page with original section composition, typography, colors, graphics and interactions.
8. Add accurate metadata and research notes.
9. Build and test the individual app and combined Pages output.

The design must feel bespoke and commercially polished. It should not resemble a generic AI template. Every landing page should have its own distinctive visual language while maintaining the overall quality bar of DevEngine.

### Visual requirements

- Strong, intentional art direction and a clear visual hierarchy.
- Excellent hero section and above-the-fold composition.
- Thoughtful typography, spacing, grid, contrast and imagery.
- Responsive behavior for small mobile, large mobile, tablet, laptop and wide desktop.
- Useful interactions and meaningful animation, not gratuitous effects.
- 3D only when it supports the concept; lazy-load it and provide graceful fallbacks.
- Functional buttons, links, menus, accordions, tabs and forms. Never ship inert controls disguised as functional UI.
- Accessibility: semantic HTML, keyboard use, focus indicators, color contrast, reduced-motion behavior and touch-friendly controls.
- Performance: responsive image sizes, modern formats, lazy-loading, optimized fonts, code splitting and no unnecessary heavy libraries.
- Realistic copy only. Never invent reviews, customer counts, ratings, awards, sales or client logos.
- Check browser console, network errors, overflow, broken assets and mobile layout before considering the design complete.

## 7. LICENSING AND ASSET HANDLING

- Reference sites are for research, not copying.
- Do not copy proprietary CSS/HTML/React source code, full page composition, brand marks, copywriting, images, illustrations, prompts or distinctive assets.
- For Uiverse or other open-source assets, inspect the exact item/repository license and attribution rules before reuse.
- For generated assets or ForgeGUI outputs, verify the generator's commercial-use terms and the rights attached to the output.
- Prefer original assets, assets supplied by the user or properly licensed commercial-use assets.
- Maintain `ASSET_CREDITS.md` or equivalent when third-party assets are used.
- Never commit secrets or put private API credentials in browser code.

## 8. MARKETPLACE METADATA AND BOUNDARIES

Each app must have a `design.config.json` in this general shape:

```json
{
  "slug": "teamly",
  "title": "Teamly",
  "description": "A concise and truthful marketplace description.",
  "category": "SaaS",
  "tags": ["collaboration", "productivity"],
  "technologies": ["Vite", "React", "TypeScript"],
  "status": "preview"
}
```

Adapt the fields carefully if useful, but keep metadata machine-readable and consistent. The build script uses it to build the preview catalog.

Keep responsibilities separate:

- This repository owns landing-page source code and static demo builds.
- The DevEngine marketplace owns product listings, accounts, payments, orders, reviews, license entitlements and protected source-code delivery.
- The app's public demo URL must not expose its private commercial source archive.
- Never put secret delivery links or paid-source URLs into public frontend metadata.

## 9. IMPLEMENTATION TASKS TO COMPLETE NOW

Complete the repository foundation in the current open workspace. Do not stop after writing a plan.

### A. Inspect and document

- Inspect the existing workspace and Git state.
- Create/update `memory.md` using the persistent project rules.
- Create `docs/reference-audit.md` with honest observations from the nine supplied sources and access limitations.
- Create `docs/architecture.md` explaining monorepo boundaries, app isolation, GitHub Pages one-site/multi-path strategy, base-path requirements and known limitations.

### B. Create the repository foundation

- Configure pnpm workspace and root scripts.
- Configure Turborepo if appropriate.
- Add a root `.gitignore` covering Node modules, Vite dist outputs, `dist-site`, caches, `.env*` (except `.env.example`) and OS/editor artifacts.
- Add a root README with project purpose, setup commands, app-creation workflow, local-development commands and deployment steps.
- Create `apps/README.md` explaining naming and app-isolation rules.
- Create a copyable `templates/landing-page-starter/` with Vite, React, TypeScript and Tailwind setup. Include example metadata and instructions for copying it into `apps/<slug>`.
- Create `packages/` only for genuine shared tooling. Avoid premature component sharing.
- Add scripts for discovering apps, building them, assembling `dist-site/` and generating the root catalog.

### C. Add CI and deployment workflow

- Create `.github/workflows/ci.yml`.
- Create `.github/workflows/deploy-pages.yml`.
- Ensure the workflow builds one combined artifact from the independent apps.
- Confirm all URL paths and Vite asset paths include the repository slug and each app slug.
- Keep output generation deterministic and fail on broken app builds.

### D. Verify the foundation

Run the available commands and report actual outcomes:

- `pnpm install --frozen-lockfile` after generating the lockfile (or the appropriate initial install command before the first lockfile exists).
- TypeScript and lint checks for the starter app.
- Starter app production build.
- Root Pages build/assembly script.
- Inspect `dist-site/` and verify the expected `index.html`, app subdirectories and asset path prefixes.
- If browser preview is available, open the starter app locally and inspect desktop/mobile.
- Do not claim GitHub deployment succeeded until the user has pushed the repository, configured Pages and a real workflow run has succeeded.

### E. Finish with an actionable handoff

At completion, report:

1. Final folder tree.
2. Files created/changed.
3. Exact local commands to run the starter and build the Pages artifact.
4. GitHub settings the user must configure manually.
5. Expected public URL pattern, with the owner placeholder if unknown.
6. GitHub repository visibility and commercial-use policy caveats.
7. Commands/tests actually run and their pass/fail results.
8. How the user should request the first landing page in the next task.

## 10. WORKING PRINCIPLES

- Implement the foundation in the current folder; do not create a new repository folder inside it.
- Preserve user work and avoid destructive commands.
- Use current stable packages and check official documentation for version-sensitive configuration.
- Prefer a simple, well-tested static architecture over a server architecture that GitHub Pages cannot run.
- Keep every landing page independent and visually distinct.
- Never fake reference research, test results, deployment status, licensing status or business metrics.
- Keep `memory.md` updated when the user confirms durable project decisions.
- Complete the setup now, run validations, and provide a precise handoff. Do not merely describe how the user could do it.

**Start by reading `memory.md`, inspecting the existing repository and Git status, then implement the foundation.**
