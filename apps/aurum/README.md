# AURUM

DevEngine landing page **#006** (`@devengine/aurum`). A premium fintech / digital-banking landing page for a **fictional** product. Its centrepiece is a fully interactive demo dashboard with balances, cards, spending insights, budgets, goals, a simulated transfer and a searchable transaction history, all on one consistent set of illustrative sample data.

> AURUM is not a bank, holds no licence and provides no financial service. Nothing on the page connects to a real account, card network or payment system.

- **Research & art direction:** [docs/research/aurum.md](../../docs/research/aurum.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Live preview:** [devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/aurum/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/aurum/) (after the next deployment)

## Brand & visual direction

- **Tagline:** *Your Money. Your Momentum.*
- **Concept: "a ledger, made calm".** A faint ledger grid, navy and ivory surfaces, mint as the single accent for positive and focus states, and a small "Au 79" element tile as the brand mark.
- **Type:** Sora Variable for headlines and the wordmark. Public Sans Variable for the interface and every figure, with tabular lining numerals. Both are SIL OFL 1.1 and self-hosted via Fontsource.
- **Colour:** navy `#101B2A`, surface `#F5F7F5`, ink `#29313D`, mint `#B5F2D2`, gold `#C3A36A` (on navy only). Text-safe variants: muted `#56606C`, gold-ink `#7A5F2C`, pos-ink `#237250` and neg-ink `#A8423F`. The brief's grey `#7D8793` failed AA, so it was darkened.

The page runs through these sections:
1. Announcement bar
2. Navigation (Overview / Banking / Cards / Insights / Security, Sign in, Explore demo)
3. Hero
4. Philosophy
5. Interactive dashboard
6. Cards
7. Spending insights
8. Budgets
9. Goals
10. Money movement
11. Transaction history
12. Features
13. Security & privacy (interface concept)
14. Mobile showcase
15. How it works
16. FAQ
17. Final CTA
18. Footer with the disclaimer and the DevEngine licence notice

## Interactive features (all local, all demo)

- **Balance visibility:** one toggle masks every amount on the page (screen readers hear "Amount hidden"). It is mirrored by the switch in the Security section.
- **Dashboard:**
  - Six WAI-ARIA tabs: Overview, Cards, Activity, Insights, Budgets, Goals.
  - Keyboard support: arrow keys, Home and End.
  - Layout: a pill strip on phones, a navy sidebar from 1024 px.
- **Cards:** switch between the Signature and Virtual concepts. Freeze/unfreeze shows a toast. "Show sample details" reveals only the masked layout ("•••• •••• •••• 4821"). There is never a CVV, PIN or network logo.
- **Insights:** This Week / Month / Year ranges, an interactive bar chart with live readout, and a donut with category buttons. Every figure is written out as text.
- **Budgets:** choose a category, edit its limit (±$25 or typed, $25–$2,000), and see a live remaining / over-budget state. "Restore" resets the limits.
- **Goals:** progress rings and a contribution slider. The slider only previews progress; space balances never change.
- **Transfer (simulation):**
  - **Details:** recipient, amount (validated), speed and note.
  - **Review:** itemised fee and total, with "Demo simulation only. No money will be transferred."
  - **Result:** "Demo Complete — This interaction was simulated. No funds were moved."
  - **Request and add money:** the same honest pattern.
- **Transaction history:** search (merchant, category, reference), category filter, incoming/outgoing segment, four sort orders, an empty state, and a details dialog.
- **Security concept:** privacy switch, alert preferences, a demo device list with Remove/Restore, and a sample activity log. It makes no security claims.
- **Mobile showcase:** a CSS phone with four screens that reflect live state (card freeze, hidden balances).

## Data model

All data lives in `src/data/`. Totals are derived, never typed twice.
- **`transactions.ts`:** 21 November-2026 transactions (merchant, category, amount, date, status, card, reference `DEMO-xxxxxx`).
- **`accounts.ts`:** three spaces totalling $24,680.50.
- **`goals.ts`:** goals that add up to the Savings and Travel space balances.
- **`budgets.ts`:** limits checked against category spend from the transactions.
- **`analytics.ts`:** January–October monthly series with internally consistent category splits. November is computed from the transactions.
- **`lib/finance.ts`:** formatting (`money`, `signedMoney` with a true minus sign) and the range aggregations.

## Technology

Vite 8, React 19, TypeScript and Tailwind CSS 4. There is no animation, chart, UI or state library:
- **Charts:** hand-built SVG.
- **Motion:** CSS only.
- **State:** one `useReducer` store in `src/state/store.tsx`.
- **Dialogs:** native `<dialog>` elements that mount their contents only while open.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/aurum dev        # http://localhost:5173/
pnpm --filter @devengine/aurum lint
pnpm --filter @devengine/aurum typecheck
pnpm --filter @devengine/aurum build      # → apps/aurum/dist (base "/")
pnpm build:pages                           # all apps with Pages base paths → dist-site/
pnpm preview:pages                         # http://localhost:4173/dev-engine-landing-pages/aurum/
```

## Structure

```text
src/
  App.tsx · main.tsx            store provider, reveal hook, initial-hash scroll, global dialogs
  state/store.tsx               balance visibility, tab, card/freeze, range, filters, limits, goals, overlays, toast
  data/                         site · accounts · transactions · cards · budgets · goals · categories · analytics · content
  lib/                          finance.ts · scroll.ts · style.ts
  components/
    dashboard/                  Dashboard (tabs, balance, quick actions) · Panels · Transactions · Flows (transfer, toast)
    charts/Charts.tsx           BarChart · Donut · Sparkline
    navigation/                 AnnouncementBar · Header · Overlays (mobile menu, sign-in)
    layout/                     Footer · LicenceNotice
    ui/                         Brand (Au tile, wordmark, PayCard) · Icons · Modal · Money
  sections/
    Story.tsx                   Hero · Philosophy · Features · HowItWorks · FinalCta
    Product.tsx                 Overview · Cards · Insights · Budgets · Goals · Movement · History · Security · Mobile · Faq
```

## Static hosting limitations

GitHub Pages serves static files only. State resets on reload. Section deep links (`#insights`, `#security`) work under the nested base path. `vite.config.ts` resolves `/<repo>/aurum/`, preloads the latin Sora face, and injects absolute canonical/OG tags when the public URL is known.

## Assets & credits

There is no photography. Icons, card art, charts, the phone frame, the Au tile, the favicon and the OG image (a screenshot of the page's own hero) are original. Fonts are OFL; see [ASSET_CREDITS.md](../../ASSET_CREDITS.md#aurum). The licence notice links to the official DevEngine purchase and contact pages. `site.socials` are empty on purpose; configure real profiles before publishing.
