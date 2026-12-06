# AURUM — research & art direction

> Slug: `aurum` · App: [apps/aurum](../../apps/aurum/) · DevEngine design #006 · Status: preview
> Research date: **2026-12-06**. A source is recorded as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed. Pages were read as text (WebFetch). **Images were not seen**, so any visual observations come from alt text, captions and filenames.

## 1. Brief

- **Category:** fintech / digital banking. AURUM is a **fictional** digital banking and personal-finance product concept. It is not a bank, holds no licence, and provides no financial service.
- **Tagline:** "Your Money. Your Momentum."
  - Statement: "A clearer view of your finances. A more confident way forward."
- **Audience:** young professionals, freelancers, digital-first families and people who want calmer money management. It also serves DevEngine buyers who are evaluating a fintech landing-page design.
- **User problem:** money information is scattered, so it is hard to see what is available, what is pending, and where spending goes.
- **Conversions (all demo-only):**
  - **Primary:** "Explore the AURUM demo" (the interactive dashboard).
  - **Secondary:** "Discover the experience", "Sign in", and quick actions (transfer, request, add money).
- **Personality:** calm, precise, trustworthy, modern, quietly premium.
- **Facts supplied by the user (from the master prompt):**
  - Name, tagline and section headlines.
  - Section list (18), dashboard tabs (Overview / Cards / Activity / Insights / Budgets / Goals) and the three How-it-works steps.
  - FAQ topics.
  - The exact transfer-simulation wording and the exact product disclaimer.
  - The palette direction: navy, ivory-white, mint, restrained gold.
- **Honesty constraints:** no real accounts, payments, card numbers, CVVs or PINs. No regulators, certifications, licences, insurance, statistics, testimonials or "bank-grade"/encryption claims. No financial advice.

## 2. Sources visited

### Banking references

| # | Reference | Access | Pages inspected | Relevant observation |
|---|-----------|--------|-----------------|----------------------|
| 1 | revolut.com | ❌ HTTP 403 | — | Nothing observed |
| 2 | monzo.com | ⚠️ partial (homepage first ~100k chars; footer not read) | Home, Pots | Pricing tiers shown plainly inline. Pots page captions describe a bills feed and a bills calendar. Trust badges under the hero. Playful, warm tone |
| 3 | wise.com | ✅ | Home, /pricing | The hero visual is a **live calculator**: send amount, recipient gets, arrival time, total fees. Pricing is a plain label / description / value list. Regulatory line in the footer |
| 4 | mercury.com | ✅ | Home, /business-banking | "Launch demo" in the nav. A "total visibility" in/out snapshot. Universal transaction search. Card limits and locks. "Not a bank" notice directly under the hero form. Footnote block at the bottom |
| 5 | chime.com | ✅ | Home, debit card page | Hero pairs a phone balance view with a physical card. Card security panel (alerts, disable transactions). Numbered disclosure footnotes |
| 6 | starlingbank.com | ✅ | Home, /features/spending-insights | Spending insights show the **monthly total above a bar chart**, a categories/merchants toggle and a date range. Budget "Spaces" with linked virtual cards |

### Fintech UX articles

| # | Reference | Access | Relevant observation |
|---|-----------|--------|----------------------|
| 7 | thelegacy.agency — fintech UX design | ✅ | One labelled balance, with pending shown beside it. Self-explaining rows (who, amount, direction, date). Itemise every fee **before** confirm. Review → confirm → receipt with a reference. Errors stated in terms of the money ("Your balance has not changed"). Persistent TEST/LIVE indicator |
| 8 | onething.design — banking app UI | ✅ | Show available and on-hold separately. Hide-balance toggle for public places. Specific status labels. Outcome screen with date, amount and reference. Freeze/limits quick to reach. Security centre with sessions and devices. Never use colour alone for positive/negative |
| 9 | fintechbase.markswebb.com | ❌ HTTP 403 | Nothing observed |

### DevEngine design library

| # | Reference | Access | Relevant observation |
|---|-----------|--------|----------------------|
| 10 | [21st.dev](https://21st.dev/) | ✅ | Hero, pricing, input and dialog components. No fintech or dashboard components named on the homepage |
| 11 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | ✅ | General React / React Native component library. Nothing fintech-specific |
| 12 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | ✅ | Stylised landing templates. A "SaaS Dashboards" category exists, but its items were not named. No finance templates |
| 13 | [ForgeGUI](https://forgegui.com/create) | ✅ | Game-asset / game-UI generator. Not relevant |
| 14 | [Uiverse](https://uiverse.io/) | ❌ HTTP 403 | Nothing observed |
| 15 | [SceneAI](https://sceneai.art/) | ✅ | Prompt library for landing pages. A few titles may be finance-themed, but this is unconfirmed |
| 16 | [Kexsio websites](https://kexsio.com/websites) | ✅ | One "Crypto" item. No banking sites |
| 17 | [Design Spells](https://designspells.com/) | ✅ | One live-numbers dashboard example. No chart or counter examples listed |
| 18 | [Nicelydone screens](https://nicelydone.club/library/screens) | 🔒 sign-in wall | No content visible |

## 3. Reference matrix

| Observed principle (source) | How AURUM turns it into an original design |
|-----------------------------|---------------------------------------------|
| Interactive product in place of a static mockup (Wise calculator, Mercury "Launch demo") | The whole dashboard section is a working demo with 6 tabs. The money-movement section runs a full simulated transfer |
| Balance first; available vs pending (thelegacy, onething, Mercury) | `BalanceBlock`: one large tabular total, then Available / Pending, then a "Demo data" badge. A global hide-balance toggle masks every amount, with an sr-only "Amount hidden" |
| Self-explaining rows; text status; never colour alone (both articles) | Each row shows merchant, date, category, a text "Pending" pill and a signed amount ("−" / "+"). Search, category, type and sort controls sit above the list |
| Itemise costs before commit; review → confirm → receipt (Wise, thelegacy) | Transfer review lists recipient, speed, fee and total, plus the required "Demo simulation only. No money will be transferred." The final state is "Demo Complete — This interaction was simulated. No funds were moved." |
| Monthly total above the chart, with a pivot (Starling) | Insights shows totals and trend vs the previous period above an interactive bar chart, a donut with category buttons, and Week / Month / Year ranges |
| Card controls on the card panel (onething, Chime, Mercury) | Freeze switch and "show sample details" switch beside the card art. Masked to four digits, with no network logos |
| Security centre with devices and sessions (onething) | Security section is labelled "Interface concept": privacy switch, alert preferences, demo device list with Remove, sample activity log. **No protection claims** |
| Disclosures as a visible layer near the hero, inline and in the footer (all banks) | A fictional-product note under the hero CTAs, the required disclaimer under the dashboard and in the footer, "(demo)" and "sample" labels inline, and an honest FAQ. No regulators or badges are copied or invented |
| Phone + card composition (Chime, Starling) | Original CSS phone frame with four switchable screens that mirror live state (card freeze, balance visibility) |

## 4. Original creative direction

- **Concept:** "a ledger, made calm". A quiet navy-and-ivory interface with a faint ledger grid, mint as the only accent for positive and focus states, and a small "Au 79" element tile as the brand mark (gold's chemical symbol, used as a quiet nod to the name).
- **Typography:**
  - **Display / wordmark:** Sora Variable (OFL 1.1, via @fontsource-variable).
  - **Interface and all figures:** Public Sans Variable (OFL 1.1), with tabular, lining numerals and no wrapping inside a number.
- **Palette:**
  - Navy `#101b2a`, surface `#f5f7f5`, ink `#29313d`, mint `#b5f2d2`, gold `#c3a36a` (on navy only) and gold-ink `#7a5f2c` (on light).
  - The brief's muted grey `#7D8793` was 3.6:1 on white, so `--color-muted` is `#56606c` (6.4:1).
  - Income and expense text use darker "-ink" variants that reach AA on light backgrounds.
- **Layout:** 84rem max width, 12-column splits for intros, generous section spacing, and alternating surface/white bands. Navy is reserved for the money-movement section, the final CTA and the footer.
- **Imagery:** no photography. Everything is UI: original SVG charts, card art (concentric gold line rings / mint wave lines), icons and the phone frame. This keeps the page light (no image requests) and avoids licensing risk.
- **What makes it distinct:** no reference uses a full multi-tab working dashboard as the centrepiece with every number cross-consistent. AURUM's figures all derive from one transaction set, so totals, budgets, insights and goals agree.

## 5. Page structure (18 sections)

| # | Section | Id | Notes |
|---|---------|----|-------|
| 1 | Announcement bar | — | Two rotating lines; dismiss persists per session |
| 2 | Navigation | — | Overview / Banking / Cards / Insights / Security, active-section pill, Sign in (explanatory dialog), Explore demo, mobile menu |
| 3 | Hero | `top` | "Your money, in a better place." Navy balance panel, tilted card, latest activity |
| 4 | Philosophy | `philosophy` | "Clarity changes how you manage money." Three principles and a balance split |
| 5 | Interactive dashboard | `overview` | "Your financial world. One clear view." Six ARIA tabs and the disclaimer |
| 6 | Cards | `cards` | "Your money, thoughtfully in hand." Card switch, freeze, masked details |
| 7 | Spending insights | `insights` | "Understand where your money goes." This Week / Month / Year |
| 8 | Budgets | `budgets` | "Give every expense a little more intention." Editable limits, over-budget state |
| 9 | Goals | `goals` | "Make room for what matters." Rings and a contribution preview |
| 10 | Money movement | `movement` | "Every movement, clearly understood." Simulated transfer |
| 11 | Transaction history | `history` | "Your financial activity, without the guesswork." |
| 12 | Features | `banking` | "Built around the way you manage money." |
| 13 | Security & privacy | `security` | "Your financial experience deserves thoughtful protection." Interface concept only |
| 14 | Mobile showcase | `mobile` | "Financial clarity, wherever life takes you." |
| 15 | How it works | `how` | "Simple by design. Clear by nature." 01 / 02 / 03 |
| 16 | FAQ | `faq` | 9 honest answers, accessible accordion |
| 17 | Final CTA | — | "Take control of your financial clarity." "Explore the AURUM demo" / "Discover the experience" |
| 18 | Footer | — | Navigation, disclaimer, DevEngine licence notice, © line, back to top |

## 6. Motion plan

- **CSS only, no motion library:**
  - Hero entrance stagger.
  - Scroll reveals (only when `html.js` is set).
  - Panel fade on tab change.
  - Bar growth and line draw on charts.
  - Card hover lift.
  - Dialog and sheet transitions.
- **Reduced motion:** a global hard stop (durations of 0.01ms, no smooth scroll). Drawn lines render complete, and all content stays visible.

## 7. Asset plan

| Asset | Source | License | Format |
|-------|--------|---------|--------|
| Sora Variable | @fontsource-variable/sora 5.3.0 | SIL OFL 1.1 | woff2; latin preloaded |
| Public Sans Variable | @fontsource-variable/public-sans 5.3.0 | SIL OFL 1.1 | woff2 |
| Icons, card art, charts, phone frame, Au tile, favicon | Original (this repo) | DevEngine | Inline SVG / CSS |
| `og-image.jpg` | Screenshot of AURUM's own hero | DevEngine | 1200×630 JPEG, about 118 KB |

## 8. Responsive plan

- **320–430px:**
  - Hero composition stacks: card under the balance panel, activity panel full width.
  - Dashboard tabs become a horizontally scrolling pill strip.
  - Overview tiles stack below 26rem.
  - Single-column grids default to `minmax(0, 1fr)`, so tabular amounts never force overflow.
- **768px:** two-column feature grid and security cards. Card and budget panels stack.
- **1024px and up:** the dashboard gets a navy sidebar tablist, and the header shows the pill navigation.
- **1600–2560px:** content capped at 84rem, with backgrounds extending to the edges.
- **Short landscape (844×390):** checked in the viewport sweep.

## 9. Licensing & attribution notes

- All visual elements are original. No reference layout, wording, imagery, logos, badges or regulatory text was copied.
- No payment-network marks are used. Card numbers are masked samples ("•••• 4821", "•••• 7350"), and no CVV or PIN appears anywhere.
- Merchant and contact names are invented for the demo.
- Fonts are OFL 1.1 (see [ASSET_CREDITS.md](../../ASSET_CREDITS.md)).

## 10. QA log (2026-12-06)

- [x] `typecheck`, `lint` and `build`: clean.
- [x] `pnpm build:pages`, served at `/dev-engine-landing-pages/aurum/`: assets load, no console errors.
- [x] 21-viewport sweep (320×568 → 2560×1440, plus 844×390 landscape): no horizontal overflow and no numeric text escaping its container.
- [x] Interaction suite, 40/40 passing:
  - **Balance and tabs:** balance toggle (global, mirrored in Security); 6 tabs plus arrow/Home/End keys.
  - **Cards:** card switch, freeze with toast, masked details.
  - **Insights, budgets and goals:** ranges, category focus, budget ±25 and typed limits with an over state, goal slider.
  - **Transfer:** validation, and the exact demo wording.
  - **History:** search, filters, sort, empty state, details dialog and Escape.
  - **Dialogs and navigation:** FAQ, sign-in dialog, quick-action dialog, phone screens, mobile menu.
  - **Links, ids and loading:** deep link and refresh, reduced motion, no-JS reveal fallback, licence and disclaimer presence and links, and no duplicate ids (including when a panel renders twice).
- [x] axe-core (WCAG 2.0/2.1/2.2 A/AA, plus best practice on desktop): 0 violations on desktop and mobile. Targets are 24px or larger on mobile.
- [x] Lighthouse (local preview build), mobile: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100. FCP 1.1s, LCP 1.1s, TBT 10ms, CLS 0.046.
- [x] Lighthouse, desktop: 100 · 100 · 100 · 100. FCP 0.3s, LCP 0.3s, TBT 0ms, CLS 0.028.
- [x] No fabricated claims: no regulators, licences, insurance, statistics, testimonials or security guarantees.
