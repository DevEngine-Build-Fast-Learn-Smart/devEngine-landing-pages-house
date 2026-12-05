# NEXORA AI

DevEngine landing page **#002** (`@devengine/nexora-ai`). It's a dark, futuristic landing page for a fictional AI workspace that brings together agent orchestration, workflow automation and analytics.

- **Research & art direction:** [docs/research/nexora-ai.md](../../docs/research/nexora-ai.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Preview URL (after deployment):** `https://<OWNER>.github.io/dev-engine-landing-pages/nexora-ai/`

## Product & design identity

- **Concept:** *Signal in the dark.* A graphite workspace where intelligence appears as light.
- **Colour roles:** electric lime (`#C7FF4D`) marks action and active intelligence; violet and blue are reserved for AI and data visualisation.
- **Typography:** Space Grotesk (display), Inter (UI), JetBrains Mono (system labels).
- **Signature object:** a Canvas 2D **neural sphere** with perspective-projected nodes, depth-faded connections, orbital rings and travelling data pulses.

The page has 14 sections: navigation, hero, ecosystem, interactive dashboard, AI agents, workflow automation, capabilities bento, analytics, how it works, use cases, pricing, FAQ, final CTA and footer.

**Fictional product.** NEXORA AI does not exist. Every metric, dataset, agent run and price is illustrative, and the page says so wherever data appears. Nothing connects to an AI service, account system or billing.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/nexora-ai dev        # http://localhost:5173/
pnpm --filter @devengine/nexora-ai lint
pnpm --filter @devengine/nexora-ai typecheck
pnpm --filter @devengine/nexora-ai build      # → apps/nexora-ai/dist (base "/")
pnpm build:pages                               # all apps with Pages base paths → dist-site/
pnpm preview:pages                             # http://localhost:4173/dev-engine-landing-pages/nexora-ai/
```

## Structure

```text
src/
  App.tsx · main.tsx
  components/
    navigation/  MainNavigation, MobileNavigation, SignInNotice, Wordmark
    hero/        HeroSection, NeuralOrb (canvas), OrbFallback (SVG)
    dashboard/   DashboardShowcase, DashTopbar, DashViews, Charts, dashboardData
    agents/      AgentsSection
    workflow/    WorkflowSection
    analytics/   AnalyticsSection
    pricing/     PricingSection
    layout/      Footer, LicenceNotice, BackToTop
    ui/          Modal, SectionHeader, AgentGlyph, Icons
  sections/      Ecosystem, Capabilities, HowItWorks, UseCases, Faq, FinalCta
  data/          site.ts (config), content.ts, analytics.ts (seeded datasets)
  hooks/         useReveal, useScrolledPast, useActiveSection, useDismiss, useTween
  lib/           scroll, style, tones
public/          favicon.svg, og-image.jpg (screenshot of this page's hero)
```

## Technology

| Area | Choice |
|---|---|
| Stack | Vite 8, React 19, TypeScript 6 (strict), Tailwind CSS 4 with app-specific `@theme` tokens |
| Motion | CSS only, plus IntersectionObserver and `requestAnimationFrame`. No animation, chart or 3D library |
| Graphics | Canvas 2D sphere and inline SVG/HTML for everything else |
| Runtime dependencies | `react`, `react-dom`, three Fontsource variable fonts |

The production JS bundle is about 95 KB gzip.

## Interactive demonstrations

All of these run locally in the browser on sample data:

- **Dashboard:**
  - views switch through the sidebar or tabs (arrow keys work)
  - search filters lists, with an empty state
  - the notifications popover supports "Mark all read", and there's a profile popover
  - Today/This-week toggle
  - agent pause/resume, workflow on/off switches, report follow toggles
- **Agents:** select an agent (click or arrow keys) and run a **simulated** task log.
- **Workflow:** inspect any node, run the six-step pipeline with animated connectors, see the completion state, and reset.
- **Analytics:** team filter and 7D/30D/90D range regenerate seeded datasets. The line chart redraws, bars resize, KPIs count up, the insight text updates, and hovering shows a tooltip. A hidden data table is provided for screen readers.
- **Pricing:**
  - Monthly/annual toggle (20% illustrative discount) and a selected-plan state.
  - On mobile, the comparison table shows the selected plan.
  - CTAs open a `mailto:` with the plan and billing period.
- **Sign in:** opens a notice that explains there are no accounts in this preview, with "Book a demo" and "Explore" options.
- **Signal cursor** (`components/ui/SignalCursor.tsx`), on mouse/trackpad only:
  - a lime core dot with a trailing orbit ring
  - over interactive elements the ring becomes a halo with a circling violet satellite, and it pulses on click
  - uses `mix-blend-mode: difference`, so it stays visible over lime buttons
  - inputs keep the native text caret; open dialogs and touch devices keep the native cursor
  - under reduced motion it follows without trailing

## Configuration — `src/data/site.ts`

| Key | Purpose |
|---|---|
| `contactEmail` | Destination for "Book a demo", plan CTAs and contact links. Defaults to `hello@nexora-ai.example`, a reserved **non-deliverable** domain; replace it. |
| `socials` | Rendered only when `href` is set |
| `legal.owner`, `legal.copyrightYear` | Standard DevEngine licence notice and copyright line |
| `legal.purchaseUrl` / `legal.contactUrl` | Official DevEngine purchase page and contact page, linked from the licence notice. Empty means plain text |

Sample data lives in `src/data/content.ts`, `src/data/analytics.ts` and `src/components/dashboard/dashboardData.ts`.

## Static deployment & base path

- `vite.config.ts` uses `/` locally, and `/<repo>/nexora-ai/` when `GITHUB_PAGES=true`. The repo name comes from `GITHUB_REPOSITORY`.
- In a GitHub Actions Pages build it injects absolute `canonical`, `og:url`, `og:image` and `twitter:image` tags; set `SITE_URL` to override. Locally those tags are omitted.
- There's no router. In-page anchors work, and shared hash links (`…/nexora-ai/#pricing`) jump to their section after load.

## Assets & licences

- **Fonts:** Space Grotesk, Inter and JetBrains Mono (SIL OFL 1.1), via Fontsource.
- **Images:** no third-party images. All graphics are original code.
- **Credits:** see [ASSET_CREDITS.md](../../ASSET_CREDITS.md).

## Quality results (2026-12-05, local Pages preview)

| Check | Result |
|---|---|
| Lint, typecheck, build, `build:pages` | ✅ |
| Viewport sweep | ✅ 21/21 clean (320 → 2560, including landscape phones) |
| Interaction suite | ✅ 48/48, 0 console errors |
| Lighthouse mobile | 100 / 100 / 100 / 100 (LCP 1.2s, CLS 0.007, TBT 20–40ms) |
| Lighthouse desktop | 100 / 100 / 100 / 100 |

Lighthouse ran against a local server without compression. Re-measure after deployment.

## Known limitations

- **Simulations only:** agent runs, workflows and analytics are simulations, not functionality.
- **Demo email:** the default contact address is a placeholder `.example` address.
- **Product name:** "Nexora" is a name used elsewhere (including a third-party SceneAI listing). Check trademarks before using the name commercially.
- **Sphere start-up:** the sphere starts after first paint (by design), so it appears a moment after the headline.
- **Safari:** Safari has no `requestIdleCallback`, so a short timeout is used instead.
