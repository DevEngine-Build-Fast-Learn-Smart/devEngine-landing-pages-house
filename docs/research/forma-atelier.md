# FORMA Atelier — research & art direction

> Slug: `forma-atelier` · App: [apps/forma-atelier](../../apps/forma-atelier/) · DevEngine design #001 · Status: preview
> Research date: **2026-12-05**. A reference is recorded as reviewed only if it was actually accessed.

## 1. Brief

- **Business / category:** Architecture and interior design studio (fictional): contemporary and luxury residential architecture, interiors, landscape, bespoke environments.
- **Audience:** Luxury homeowners, property developers and investors, hospitality and resort developers, commercial property owners.
- **User problem:** Choosing an architect for a high-stakes, long project. Visitors need evidence of taste, rigour and a calm, trustworthy process before they reach out.
- **Primary conversion:** Request a private consultation.
- **Secondary:** Explore the portfolio, read the featured case study.
- **Brand personality:** Elegant, minimal, architectural, confident, timeless.
- **Facts supplied:** Brand name, tagline ("Architecture Beyond Ordinary."), suggested headlines, project names, section list. Everything else is fictional by design. **No clients, awards, statistics or testimonials** are claimed.

## 2. Reference sweep

Method: automated HTTP fetches of each URL, plus a second pass over the relevant sub-pages. JavaScript was not executed, so client-rendered galleries and previews were not seen. No login or paywall was bypassed.

| # | Reference | Access | Pages / categories inspected | Relevant observation |
|---|-----------|--------|------------------------------|----------------------|
| 1 | [21st.dev](https://21st.dev/) | ✅ | `/community/components`, `/community/templates` | Large hero (1,152), gallery (272), navigation-menu (477) and scroll-area categories. Portfolio templates are listed by name only (agency, photographer, 3D-scroll portfolio). It confirms that "scroll media expansion" and "container scroll" heroes are common, so we avoided the expected full-screen zoom-on-scroll cliché. |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | ✅ | Product listing | Short, specific positioning line plus one category tag. This informed the concise hero statement and the marketplace description in `design.config.json`. |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | ✅ | Agency Portfolio, Parallax Scroll, Scroll Reveals, Text Animations | Motion catalogue: curtain-split image panels, framed image that zooms to full viewport, masked word reveals, lens/aperture reveals, scroll-tracked letter spacing. These are named with one-line descriptions only; no code or previews were viewed. |
| 4 | [ForgeGUI](https://forgegui.com/create) | ✅ (marketing page) | Home / FAQ | A game-UI asset generator, so not relevant to an architecture site. No ForgeGUI assets were used. |
| 5 | [Uiverse](https://uiverse.io/) | ❌ HTTP 403 | Home, `/buttons` | Blocked for automated access. Not reviewed. |
| 6 | [SceneAI](https://sceneai.art/) | ⚠️ partial | Home, `/landing-pages` | The home page lists heroes, galleries and backgrounds (curved galleries, 3D image rings, coverflow). The `/landing-pages` grid is JS-rendered and showed only filter labels. Prompt text is gated and was not used. |
| 7 | [Kexsio websites](https://kexsio.com/websites) | ✅ | Architecture category | The category exists, but the URL filter didn't apply server-side. Relevant items: "Modular Homes" (Architecture) and "Interior Design Studio" (Next.js + GSAP). These are names and stacks only, with no layouts visible. |
| 8 | [Design Spells](https://designspells.com/) | ✅ (home); tag pages 404 | Home | Transition-focused spells: sheet transitions, element morphing, smooth browsing transitions. The underlying principle is that motion should explain spatial relationships, not decorate. |
| 9 | [Nicelydone](https://nicelydone.club/library/screens) | 🔒 sign-in | Library | Sign-in wall. Not reviewed, and no attempt was made to get past it. |

## 3. Reference matrix

| Reference (specific item) | Observed principle | How it became something original |
|---|---|---|
| Uilora · Scroll Reveals ("Lens Portal", masked reveals) | Revealing an image through a shaped opening builds anticipation | **"Aperture" reveal:** images open from a narrow vertical slot, like a shutter on a façade. Built in CSS `clip-path`. Used on the hero photograph and editorial figures, never on text. |
| Uilora · Parallax ("Scroll Zoom") | A framed image growing to full bleed signals "enter this story" | **Window-to-full-bleed:** the Quiet Horizon case study opens as a framed window that widens to the full width via a CSS scroll-driven animation. It has no JS cost, and a static fallback. |
| Uilora · Text Animations ("Masked Reveal") | Staggered line reveals give headlines weight | Hero headline lines rise out of a mask on load. They never wait for the image, and are disabled under reduced motion. |
| 21st.dev · gallery and navigation categories | Portfolio grids default to uniform cards | **Asymmetric editorial spread:** four projects, four different aspect ratios and column offsets, plus a typographic studio note filling the fifth cell. On mobile it becomes a calm stack. |
| Kexsio · architecture and interior category | Studio sites tend toward dark, generic "agency" templates | A light, paper-like **ivory/cream** base with dark bands only for cinematic moments (hero, case study, process, contact). |
| Design Spells · transitions | Motion should explain where things go | The mobile menu, project dialogs and the philosophy image swap all move along the reading direction. Each closes the way it opened. |
| UIComet listing | One clear line of positioning | A single-sentence hero statement, and a metadata strip ("Featured concept / Typology / Setting") instead of marketing claims. |

## 4. Original art direction

- **Concept:** *The drawing set.* The page reads like a bound set of architectural sheets: numbered section labels ("01 — The studio"), hairline datum rules, figure captions ("Fig. 01"), specification tables, a plan-drawing motif (door swing and gridlines) and pictogram icons drawn as line work. Photography is the "built" counterpart to the drawings.
- **Typography:**
  - Cormorant Garamond Variable (display, including italic for emphasis).
  - Manrope Variable (UI and body).
  - Both are SIL OFL 1.1 and self-hosted via Fontsource, with no Google Fonts request.
  - Fluid `clamp()` scale: display XL 52px → 160px, LG 40 → 104, MD 32 → 64, labels 11px uppercase with 0.22em tracking.
- **Colour palette:**

  | Token | Value | Use |
  |---|---|---|
  | ivory | `#F4F1EA` | Page background |
  | cream | `#EAE5DA` | Alternate section background |
  | sand | `#DDD5C6` | Alternate section background |
  | ink | `#20211E` | Text, dark bands |
  | night | `#171815` | Dark bands |
  | olive | `#5C5F54` | Muted text on light surfaces |
  | bronze-deep | `#6B5A40` | Accent text on light surfaces |
  | bronze | `#A88F6A` | Accent on dark surfaces |
  | mist | `#C9C2B4` | Muted text on dark surfaces |

  Every text/background pair was computed at ≥ 4.9:1, which meets WCAG AA.
- **Layout rhythm:**
  - 12-column grid, 92rem maximum width, fluid gutters (20px → 64px).
  - Section spacing scales from 88px to 192px.
  - Deliberate asymmetry: headings span 7 columns, with images offset into columns 8–12 or 9–12.
- **Visual motif:** Hairline rules, numbered sheets, figure captions and line pictograms. The oversized "FORMA" wordmark is cropped by the footer like a building on a horizon.
- **Imagery direction:**
  - Warm, quiet stock photography of real places: white lime courtyards, plaster stairs, concrete in low sun, dunes at dusk.
  - A single house **photo grade** (`saturate .78, sepia .07`) unifies sources. Two images have a stronger per-image grade.
- **What makes it distinct from the references:** No glassmorphism, gradients-as-decoration or floating shapes. Light-first rather than dark-agency. The motion vocabulary (apertures, windows, datum lines) is drawn from architecture itself rather than from generic UI effects.

## 5. Page structure

| # | Section | Purpose | Notes |
|---|---|---|---|
| — | Navigation | Orientation and constant consultation CTA | Transparent over the hero, ivory band after 48px of scroll. Active section underline. Full-screen `<dialog>` menu below 1024px. |
| — | Hero | Stop the scroll; state the idea | Courtyard photo with aperture reveal and scroll drift. Masked headline. Two CTAs. Metadata strip and scroll indicator. |
| 01 | Studio | Who we are, editorially | Magazine-spread asymmetry, plan-drawing motif, Fig. 01. |
| 02 | Selected work | Portfolio exploration | Four fictional studies. Cards open an accessible dialog with gallery and facts; Quiet Horizon links to its case study. |
| 03 | Featured case study | Depth and rigour | Window-to-full-bleed opening, concept and inspiration, two figures, material swatches, specification table ("Conceptual study — not built"). |
| 04 | Philosophy | Values made tangible | Accessible tab index (Light / Material / Proportion / Nature / Experience) with cross-fading imagery. Hover previews on desktop. |
| 05 | Expertise | Services | 2×2 hairline grid. Line pictograms draw on hover. Each "Discuss…" button pre-selects the service in the contact form. |
| 06 | Process | Reassurance through method | Five stages. Sticky heading with a live stage counter. The datum line fills as stages cross the viewport centre. |
| 07 | Approach | Three commitments | Shadow photograph with an overlapping caption and Roman-numeral list. |
| 08 | Working together | Replaces testimonials honestly | A studio principle (attributed to the studio) and three commitments, with an explicit note that no client testimonials are shown. |
| 09 | Contact | Conversion | Validated form that opens the visitor's email app (mailto). Honest status text and a direct email link. |
| — | Footer | Close and navigate | Tagline, navigation, contact, configurable socials, fictional-studio disclosure, back-to-top, cropped wordmark. |

## 6. Motion plan

- **Libraries:** none. CSS transitions and keyframes, CSS scroll-driven animations (`animation-timeline: view() / scroll()`) as progressive enhancement, and IntersectionObserver for reveals, the active nav item and process stages.
- **Key interactions:**
  - page entrance (hero aperture plus masked headline)
  - nav underline draw
  - button "light rising" fill
  - project hover (image scale, de-grade, caption hint, title underline)
  - aperture reveals for figures
  - case-study window widening
  - parallax drift on selected images
  - philosophy cross-fade
  - pictogram line drawing
  - process datum fill
  - staggered mobile menu
  - smooth back-to-top
- **Reduced motion:** every animation and transition is effectively disabled. Reveal states start visible, parallax and scroll-driven effects are off, and smooth scrolling is off. This was verified by automated test.

## 7. Asset plan

| Asset | Source | License and attribution | Format and budget |
|---|---|---|---|
| 14 photographs | Unsplash (12), Pexels (2), each page opened and licence wording confirmed 2026-12-05 | Unsplash License / Pexels License. Attribution not required, but provided in [`ASSET_CREDITS.md`](../../ASSET_CREDITS.md) | AVIF + WebP at 640/1024/1600 (2400 for full-bleed). Hero 2400 AVIF is 283 KB. |
| Fonts | Fontsource packages | SIL OFL 1.1 | Variable woff2. Latin subset is about 38 KB per style, and only the needed unicode ranges download. |
| Icons, favicon, plan motif | Original SVG | Original work | Inline SVG |
| OG image | Crop of the hero photograph | As the hero photo | 1200×630 JPEG, 238 KB |

**Licensing caution for the marketplace.** The Unsplash and Pexels licences allow commercial use, but **forbid selling the photos unaltered** or redistributing them as a competing stock collection. The photos are fine on the public demo. For the paid source download, DevEngine should **ship placeholders or instruct buyers to supply their own imagery** rather than bundling these files. This must be confirmed before sale. See [`ASSET_CREDITS.md`](../../ASSET_CREDITS.md).

Photographs depict real places. On the page they illustrate *fictional* concepts and are never captioned as real projects.

## 8. Responsive plan

| Width | Layout |
|---|---|
| 320–415px | Compact "FORMA" mark. Single column throughout. Hero CTAs stack full width. Project cards stack with a permanent "View project" hint (no hover on touch). |
| 416–767px | Full wordmark, side-by-side hero CTAs, two-column form. |
| 768–1023px | Asymmetric portfolio grid, 2×2 services, two-column studio intro. The menu is still the overlay; the consultation CTA appears in the bar. |
| 1024px+ | Full desktop nav, 12-column compositions, sticky philosophy image and process heading. |
| 1600px+ | Content capped at 92rem. Photography stays full bleed. |
| Short landscape (≤ 34rem tall) | Hero headline scales with viewport height and the metadata strip hides. |

The hero uses `100svh` (small-viewport units) and safe-area insets; `viewport-fit=cover` is set.

## 9. Licensing & attribution notes

- No code, layout, copy, prompt or asset was copied from any reference site.
- No assets from Uiverse, SceneAI, 21st.dev, Kexsio or ForgeGUI were used.
- Photograph credits are in `ASSET_CREDITS.md`, and the source URLs are in `apps/forma-atelier/scripts/build-images.sh`.

## 10. QA log (2026-12-05, local Pages preview at `/dev-engine-landing-pages/forma-atelier/`)

- [x] `lint`, `typecheck`, `build`, and `pnpm build:pages`. Every asset path is under `/dev-engine-landing-pages/forma-atelier/`.
- [x] 21 viewports (320×568 → 2560×1440, including landscape phones): zero horizontal overflow, zero console or network errors, zero broken images.
- [x] 34 automated interaction checks: menu (focus, Escape, scroll lock, focus return), nav, active section, project dialogs (focus trap, enquiry prefill), case-study link, philosophy tabs (click, arrows, End), service prefill, process stages, form validation and mailto hand-off, deep link and refresh, trailing-slash redirect, reduced motion.
- [x] Lighthouse (local server, no compression), mobile and desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- [x] No fabricated claims. Fictional status is disclosed in the portfolio intro, project facts, case-study spec, testimonial note and footer.
