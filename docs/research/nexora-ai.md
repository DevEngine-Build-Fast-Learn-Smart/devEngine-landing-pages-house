# NEXORA AI — research & art direction

> Slug: `nexora-ai` · App: [apps/nexora-ai](../../apps/nexora-ai/) · DevEngine design #002 · Status: preview
> Research date: **2026-12-05**. A reference is recorded as reviewed only if it was actually accessed.

## 1. Brief

- **Category:** AI SaaS. A fictional AI workspace for agent orchestration, workflow automation and analytics.
- **Audience:** founders, marketing and operations teams, software companies, analysts, agencies, growing organisations.
- **Problem:** work is fragmented across tools, and "AI" usually means another chat window rather than coordinated work.
- **Primary conversions:** explore the platform; book a demo. **Secondary:** explore agents, see the workflow, compare plans.
- **Personality:** intelligent, confident, futuristic, precise, minimal, premium.
- **Supplied facts:** product name, taglines, agent names (Atlas, Nova, Orbit, Pulse), workflow steps, plan names, FAQ topics, colour palette starting points.
- **Not claimed:** customers, logos, partnerships, testimonials or performance claims. All values are labelled illustrative.

## 2. Reference sweep

Method: automated HTTP fetches. JavaScript was not executed, so client-rendered previews were not seen. No sign-in or paywall was bypassed. FORMA Atelier's audit from earlier the same day was reused for each site's general status; a second pass focused on SaaS-relevant categories.

| # | Reference | Access | Inspected | Relevant observation |
|---|---|---|---|---|
| 1 | [21st.dev](https://21st.dev/) | ✅ | `/community/components`, pricing-section category | Large SaaS categories: Heroes (1,152), Dashboards (400), Charts & Data Viz (246), Grids & Bento (620), Pricing Sections (195–216; the page counts disagree), Tabs, Accordions, Toggles, AI Chats. Pricing entries include toggle cards, ROI calculators, segmented controls and "dark bento pricing". |
| 2 | [UIComet · Uilora](https://launches.uicomet.com/products/uilora-bc1Uu) | ✅ | Listing | Concise positioning plus a category tag. It informed the one-line product statement and the "concept preview" status chip. |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | ✅ | SaaS Dashboards, Pricing, Bento Grids, Feature Grids, FAQ | Dashboards span many styles (Glassmorphism, Lumina "glowing", Y2K "futuristic"). Pricing covers per-card sliders, a feature-comparison matrix and monthly/yearly toggles. Bento tiles combine a chart, a table and a visual. FAQs use one distinctive effect each (spotlight, terminal, timeline). Several items are Pro-gated. Names and one-line descriptions only. |
| 4 | [ForgeGUI](https://forgegui.com/create) | ✅ (marketing page) | Home | A game-asset generator, not relevant to SaaS. Nothing was used. |
| 5 | [Uiverse](https://uiverse.io/) | ❌ HTTP 403 | — | Blocked. Not reviewed. |
| 6 | [SceneAI](https://sceneai.art/) | ⚠️ partial | Home, `/backgrounds` | AI-themed prompt entries listed by name (e.g. "Neurolink Hero Section", "ClarionAI", "Nexo Landing Page"). **It also lists an entry called "Nexora Landing Page".** Its content is paywalled and was not seen; no prompt or visual was used. The backgrounds page rendered no names. |
| 7 | [Kexsio](https://kexsio.com/websites) | ✅ | Dashboard category | Only "CRM" is clearly labelled Dashboard. No AI/SaaS templates are clearly labelled. "3D Particle Agency" (React + Three.js) is the closest technical reference. |
| 8 | [Design Spells](https://designspells.com/) | ✅ (home) | Home | Relevant spells: a real-time email-volume dashboard, and an orb-style picker. Principle taken: live data and objects with presence make software feel alive. |
| 9 | [Nicelydone](https://nicelydone.club/library/screens) | 🔒 sign-in | — | Sign-in wall. Not reviewed, and no attempt was made to get past it. |

## 3. Reference matrix

| Reference (item) | Observed principle | Original transformation |
|---|---|---|
| 21st.dev · Dashboards / Charts categories | Product credibility comes from real interface density | A **working** dashboard built from components: switchable views, search, popovers, period toggle, switches. No screenshot is used. |
| Uilora · Pricing ("monthly/yearly toggle", "feature comparison matrix") | Toggles and comparisons reduce decision friction | A billing toggle, a **selected-plan state** that also drives the mobile comparison table (one plan at a time), and plan-specific mailto CTAs. |
| Uilora · Bento grids ("chart, table, visual") | Bento tiles work when each tile shows its feature | Capabilities bento: six tiles, each with its own live mini-visual (agent graph, flow chips, cited brief, area chart, search, review thread). |
| Uilora · FAQ ("one distinctive effect") | Restraint: one effect per component | A FAQ with a single gesture: the lime "+" rotates into "×", with grid-row height animation. |
| Design Spells · live dashboard, orb picker | Live data and a signature object build presence | The **neural sphere** hero object (Canvas 2D), status dots that "ping", and a simulated agent console log. |
| SceneAI · AI/neural hero listings | Neural visuals are common in AI heroes | Avoided particles and generic gradient blobs. The sphere is a structured node graph with orbital rings and data pulses, drawn from a perspective projection. |

## 4. Original art direction

- **Concept: *Signal in the dark.***
  - A graphite environment where intelligence shows up as light.
  - Electric lime marks action and "intelligence happening"; violet and blue are reserved for AI/data visualisation.
  - Mono "system labels" give it the voice of an operating system.
- **Typography** (all SIL OFL 1.1, self-hosted via Fontsource):
  - Space Grotesk Variable: display, with tight negative tracking.
  - Inter Variable: UI and body text.
  - JetBrains Mono Variable: system labels and data.
  - Fluid `clamp()` scale: display XL runs from 42px to 116px.
- **Colour:**

  | Token | Value | Notes |
  |---|---|---|
  | midnight | `#090B10` | Page background |
  | deep | `#0D1017` | |
  | surface | `#141923` | |
  | surface-2 | `#1B2230` | |
  | line | `#252C39` | Borders |
  | lime | `#C7FF4D` | Hover `#D7FF80` |
  | violet | `#A48AFF` | Lifted from the brief's `#9875FF` for contrast |
  | blue | `#7A9CFF` | Lifted from the brief's `#648BFF` for contrast |
  | fg | `#F5F7FA` | Primary text |
  | fg-2 | `#C6CBD5` | Secondary text |
  | muted | `#8F98A8` | Lifted from the brief's `#8992A3` for contrast |

  Every text/surface pair is ≥ 5.48:1, measured.
- **Materials:**
  - Matte graphite panels with a 1px top "edge light", a fine 56px grid texture, and controlled radial light sources.
  - Glass blur only on the sticky nav and the modal backdrop.
  - The gradient text (`.text-signal`) is limited to one phrase per headline.
- **Distinctness from FORMA Atelier:**
  - FORMA is warm, light and editorial, with serif type and photography.
  - NEXORA is dark and technical, with geometric sans type and code-drawn graphics only. They share nothing visually.

## 5. Page structure (14 sections)

| # | Section | Composition |
|---|---|---|
| — | Navigation | Pill nav with lime active dot. "Sign in" opens an honest notice. Full-screen mobile dialog menu. |
| — | Hero | Split layout: headline and CTAs on the left, the Canvas neural sphere on the right with two floating status chips. Scroll cue. |
| 01 | Ecosystem | Statement plus a marquee of generic integration *categories* (no brands, disclaimer included). |
| 02 | Intelligent workspace | A full interactive dashboard mockup in a window frame. Sidebar on desktop, tab bar on mobile. |
| 03 | AI agents | A constellation selector around a core (lg), a 2×2 grid on mobile, and a detail console with a simulated task run. |
| 04 | Workflow | Six runnable nodes: a horizontal pipeline from lg, a vertical rail on mobile, plus a step inspector. |
| 05 | Capabilities | Asymmetric 4-column bento with six unique visuals. |
| 06 | Analytics | Team filter and range control, KPIs that count up, line chart (vs previous), workflow bars, generated insight. |
| 07 | How it works | Three stages on a gradient rail that fills on reveal. |
| 08 | Use cases | An editorial matrix: team, problem, agent flow chips, outcome. |
| 09 | Pricing | Billing toggle, selected-plan state, comparison table. Prices are labelled illustrative. |
| 10 | FAQ | Sticky heading plus an accessible accordion. |
| — | Final CTA | Concentric orbit rings with a travelling satellite and the two CTAs. |
| — | Footer | Columns, contact, the DevEngine licence notice, copyright and back-to-top. |

## 6. Motion plan

- **Libraries:** none. CSS keyframes and transitions, IntersectionObserver reveals, `requestAnimationFrame` for the sphere and the KPI tweens.
- **Motion inventory:**
  - hero entrance stagger (blur → sharp)
  - sphere rotation, pointer tilt and data pulses
  - status pings
  - marquee
  - dashboard view-swap stagger and bar growth
  - popover pop-in
  - agent console log lines
  - workflow packets travelling along connectors
  - chart line draw and area fade
  - bar width transitions
  - capability flow lines and caret
  - how-it-works rail fill
  - pricing lift on selection
  - FAQ rotation and height
  - final orbit satellite
- **Reduced motion:**
  - All animation and transition durations collapse.
  - The sphere renders one static frame (verified by comparing canvas snapshots).
  - Reveals start visible, the marquee stops, and simulated runs advance near-instantly.

## 7. Asset plan

- **No photographs or third-party images.** Every visual (sphere, glyphs, icons, dashboard, charts, favicon) is original code.
- **OG image:** a 1200×630 screenshot of the page's own hero, an original DevEngine work.
- **Fonts:** Space Grotesk, Inter, JetBrains Mono (OFL 1.1). Credits are in [`ASSET_CREDITS.md`](../../ASSET_CREDITS.md).

## 8. Responsive plan

| Width | Behaviour |
|---|---|
| 320–415px | Menu button only (no "Get started" in the bar), stacked hero CTAs, sphere below the copy. The dashboard uses a 4-tab bar with 2×2 metrics and drops the search field. Agents in a 2×2 grid, vertical workflow rail, single-column pricing with a one-plan comparison. |
| 416–1023px | "Get started" appears in the bar; dashboard tabs; two-column bento; workflow rail. |
| ≥ 1024px | Pill nav, split hero, dashboard sidebar, agent constellation, horizontal workflow pipeline, 4-column bento. |
| ≥ 1600px | Content capped at 84rem; the sphere bleeds toward the edge. |

The hero uses `100svh` and safe-area insets.

## 9. Licensing, trademark & honesty notes

- No code, layout, copy, prompt or asset was copied from any reference.
- **Name caution:** "Nexora" appears as a third-party entry name on SceneAI, and is likely used by real companies. Before commercial use of the *name* NEXORA in a real product context, DevEngine should check trademarks. As a fictional demo brand inside a template it is presented with the DevEngine licence notice.
- **Disclosures on the page:** fictional and illustrative status is stated in the hero chip, dashboard footer note, agent console, workflow controls, ecosystem disclaimer, analytics note, pricing lede, FAQ answer and sign-in notice.
- **Footer:** the standard DevEngine licence notice is present and identical in wording to FORMA Atelier.

## 10. QA log (2026-12-05, local Pages preview at `/dev-engine-landing-pages/nexora-ai/`)

- [x] Lint, typecheck, build and `pnpm build:pages` pass. All asset paths are under `/<repo>/nexora-ai/`.
- [x] 21 viewports (320×568 → 2560×1440, including landscape phones) are clean. Fixed along the way: an `sr-only` table that overflowed at 320px.
- [x] 48/48 automated interaction checks pass, with 0 console errors. They cover the nav, mobile menu (focus, Escape, scroll lock), sign-in notice, dashboard (tabs, arrow keys, period, search and empty state, notifications, profile, pause, switches, follow), agents (select, arrows, simulated run), workflow (inspect, run, complete, reset), analytics (range, team, tooltip, aria-pressed), pricing (toggle, select, mailto, compare), FAQ (mouse and keyboard), licence notice, back-to-top, deep link and refresh, and reduced motion (static sphere).
- [x] Lighthouse on the local preview server (no compression):
  - Mobile: 100 / 100 / 100 / 100 (Perf / A11y / BP / SEO). LCP 1.2s, CLS 0.007, TBT 20–40ms.
  - Desktop: 100 / 100 / 100 / 100. LCP 0.3s, CLS 0, TBT 0ms.
  - Before the fixes, mobile Performance was 93 (TBT 310ms). Deferring the sphere's start-up to idle time and anchoring a decorative glow fixed it.
