# MONOGRAPH — research & art direction

> Slug: `monograph` · App: [apps/monograph](../../apps/monograph/) · DevEngine design #004 · Status: preview
> Research date: **2026-12-05**. A source is recorded as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed.

## 1. Brief

- **Category:** creative agency / studio portfolio. MONOGRAPH is a fictional independent creative practice working across brand identity, digital experience, art direction and motion.
- **Tagline:** "Ideas, Made Unmistakable." Supporting line: "A creative practice for brands, experiences, and everything in between."
- **Audience:** founders, marketing leads and cultural organisations looking for a distinctive identity or digital partner. Design-literate visitors who judge a studio by its craft.
- **Conversions:**
  - **Primary:** start a project (inquiry form → `mailto:`).
  - **Secondary:** browse the work archive, read the case studies, explore the capabilities, try the experiments, read the journal.
- **Personality:** confident, editorial, precise, playful in detail.
- **Not claimed:** no real clients, awards, metrics, staff, addresses, testimonials or results. Every project is labelled "Concept project", "Self-initiated study" or "Independent visual exploration".

## 2. Sources visited

Method: automated HTTP fetches rendered to markdown, with no JavaScript execution. Motion was inferred from visible labels and copy only; client-rendered galleries and hover states were not seen.

### Studio references

| Source | Access | Observations (principles only) |
|---|---|---|
| [Pentagram](https://www.pentagram.com/) · /work | ✅ 200 (home partly verbatim; /work fully read) | **Work:** "Showing the latest 40 projects", grid cards with title, one-line description and sector tags, plus "Load more". **Filters:** Discipline and Sector menus. **Cards:** tags only, no client or year. |
| [Non-Linear](https://non-linear.studio/work) · /work/shift5 | ✅ 200 | **Work:** a "Select Work" strip, then an "All Work" list sortable by recent, alphabetical or industry. **Rows:** client · disciplines · year. **Case study:** Challenge → Approach → Results, then related work. **Services:** four headings. |
| [Jaunt](https://jauntstudio.com/) · /projects/jonno-clifford | ✅ 200 | **Featured work:** numbered 01, 02…, with client · year · services inline. **Case study:** Challenge, Solution, Key features, Next project. **Motion:** the copy describes a reduced-motion fallback (not verified in code). |
| [Instrument](https://www.instrument.com/) | ✅ 200 (truncated) | **Work:** "Recent work" filter tabs (all / brand / marketing / product). **Clients:** listed as text. |
| [Locomotive](https://locomotive.ca/) | ✅ 200 | **Featured work:** five projects, each "Read more about this project", plus "See all projects". **Voice:** people-first. |
| [Unseen](https://unseen.co/) | ✅ 200 | **Filters:** All / Branding / Digital / Motion / Experiment. **Entry:** an audio gate, "Click & Hold" and "Drag to explore". The project list was not in the readable text. |
| [Drool](https://www.drool.design/projects/drool) | ✅ 200 (case study) | **Case study order:** stat row, Challenge, Strategy (numbered), Results, before/after. **Metrics:** self-reported and unaudited, so deliberately **not** emulated. |
| [Porto Rocha](https://www.portorocha.com/) | ⚠️ 200, truncated | **Work:** an index of cards with client name and a one-line tagline. No filters seen. A news feed dominates the page. |
| [Studio Freight](https://studiofreight.com/) | ⚠️ 200, 610 chars | Navigation and tagline only (likely JS-rendered). Nothing else observed. |
| [Collins](https://www.collins.com/) | ❌ 301 → collinsaerospace.com | A different organisation. Not followed and not used. |

### DevEngine reference library (re-checked)

| Source | Access | Relevance |
|---|---|---|
| 21st.dev | ✅ | **Catalogue:** community component catalogue (Heroes, Galleries, Team sections and more). Used as general pattern vocabulary only. |
| UIComet · Uilora | ✅ | Vendor launch page ("700+ components"). Nothing used. |
| Uilora templates | ✅ | Lists an "Agency Portfolio" category (paid plan). Item pages were not opened, so nothing was used. |
| ForgeGUI | ✅ | A game-UI asset generator; not relevant. |
| Uiverse | ❌ 403 | Not reviewed. |
| SceneAI | ✅ | A paid prompt library. Nothing used. |
| Kexsio | ✅ | Portfolio and Agency categories ("Studio Motif Template", "Creative Studio"). Names only; not opened. |
| Design Spells | ✅ | A micro-interaction gallery (Motion / Interaction / Transition tags). It informed the idea of small, rewarding details: the plate wipe and the cursor label. |
| Nicelydone | 🔒 sign-in | Not reviewed. |

## 3. Reference matrix

| Observed principle | Seen at | MONOGRAPH's own form |
|---|---|---|
| Taxonomy as a metadata row, with filters | Non-Linear, Pentagram, Instrument, Unseen | **Filters:** chips (All / Branding / Digital / Campaigns / Motion) with live **counts** and a polite live-region count. **Views:** a grid / index toggle; the index view rows read No. · title · disciplines · status · year. |
| Numbered featured work | Jaunt | **Numbering:** a mono index system everywhere: project Nos., section numbers "(01)…(09)", principles "P—01", "Fig." captions. |
| Case study as a fixed sequence | Non-Linear, Jaunt, Drool | **Case study:** an eight-part sequence (Context → Final presentation) in a full-screen dialog, with previous/next. **Outcomes:** no stats row or "results"; a disclaimer states that it is fictional. |
| Typographic lead with a one-line tagline | Unseen, Jaunt, Non-Linear | **Hero:** a three-line display headline with an italic serif insertion and a variable-width wordmark animation. |
| Interaction gates hide content | Unseen (counter-example) | **No gate:** all content is readable immediately. The experiments are optional and keyboard-operable. |
| Editorial feed | Pentagram, Porto Rocha | **Journal:** five short studio notes in a reader dialog, honestly labelled as preview excerpts. |

## 4. Original art direction

- **Concept: "the monograph".** The site reads like a design-studio monograph or specimen book: paper, ink, an index, folios and figure captions. Typography *is* the identity.
- **Typography:**
  - **Archivo Variable:** width 62–125 and weight 100–900; the expressive voice, pushed to its extremes.
  - **Instrument Serif:** italic, used as a human aside inside grotesk headlines.
  - **IBM Plex Mono:** index and metadata.
  - **Licence:** all three are SIL OFL 1.1, self-hosted via Fontsource.
- **Colour:**
  - paper `#F1EFE8`, paper-2 `#E8E5DC`, ink `#171717`, cobalt `#304CFF` (signature), signal `#F05A3A` (rare accent, graphic use only), pale `#E5E9FF`
  - muted `#63625C`: the brief's `#777670` failed AA on paper
  - dim `#A3A29B` on ink, cobalt-soft `#8DA0FF` on ink
  - Lighthouse colour-contrast passes.
- **Grid:** 12 columns with a fluid gutter, asymmetric placements and hairline rules.
- **Motifs:**
  - **Plate reveal:** a cobalt plate wipes off images, like a print plate being laid down.
  - **Registration-mark cursor.**
  - **Width-axis animation:** "VISIBLE." expands from condensed to wide.
  - **Rotating tagline seal.**
- **Imagery:** all project artwork is **original SVG**, one visual identity per fictional project. A few licensed photos are used only as clearly captioned **mood references** and studio atmosphere.
- **Distinctness:** none of the references uses a specimen-book system, live variable-axis tools, or original artwork generated in code. The layouts, copy and graphics are original.

## 5. Page structure

1. Index bar
2. Navigation: Work / Studio / Services / Journal, Contact, "Start a project", mobile index overlay
3. Typographic hero
4. Manifesto (five principles)
5. Work archive (filters, counts, grid/index)
6. Featured case study: KINFIELD, in-page
7. Case-study dialog for all five projects
8. Capabilities accordion, with "Seen in" chips that open case studies
9. Scroll-aware process
10. Visual systems specimen board
11. Experiments: type tuner and poster generator
12. Studio / about
13. Journal and reader dialog
14. Inquiry form (validated, `mailto:`)
15. Footer with the DevEngine licence notice

## 6. Motion plan

- **Approach:** CSS only, plus `requestAnimationFrame` for the cursor and the type tuner's "Breathe". No animation library.
- **Interactions:**
  - line-by-line headline entrance and width-axis expansion
  - plate wipes and fades via IntersectionObserver
  - card hover: cover scale, index shift, underline
  - chip / plate button fills
  - sheet slide-up dialogs
  - marquee
- **Reduced motion:** everything renders static and visible; "Breathe" is disabled with an explanation; the cursor stops trailing.

## 7. Asset plan

| Asset | Source | Licence |
|---|---|---|
| Project artwork (5 × cover + detail), specimens, monogram, favicon, seal, OG image | Original (SVG/CSS; the OG image is a screenshot of the page) | Original work |
| 6 photographs (mood references, studio) | Unsplash / Pexels (see ASSET_CREDITS.md) | Unsplash License / Pexels License |
| Archivo, Instrument Serif, IBM Plex Mono | Fontsource | SIL OFL 1.1 |

**Photo screening:**
- **Stage photo:** the agent's first choice (Unsplash `0BZcsD8UVmM`) was **rejected** after a full-resolution check showed a corporate logo on the stage. It was replaced by `SskIhXN5p5Q`.
- **Bottles:** both bottle candidates were weak matches and were not used; Kinfield uses original SVG instead.

## 8. Responsive plan

- **320–600:** single column; the index bar trims to two items; a smaller seal sits above the headline (hidden on short landscape screens); filters wrap.
- **768:** two-column archive with a staggered offset; the hero CTAs sit side by side.
- **1024+:** desktop navigation; sticky side columns (capabilities, process, featured meta).
- **1600–2560:** content capped at 104rem; the mega type is capped at 15rem and by 19svh.

## 9. Licensing & attribution notes

- **Fictional work:** the photos show real scenes but illustrate fictional concepts, and are captioned as mood references. They must not be presented as client work.
- **Paid template:** see the commercial-distribution caveat in ASSET_CREDITS.md before bundling the photos.
- **Contact:** `studio@monograph.example` is a non-deliverable placeholder.
- **Purchase URL:** `legal.purchaseUrl` stays empty until DevEngine supplies one.

## 10. QA log (2026-12-05)

- [x] **Static checks:** `lint`, `typecheck` and `build` pass. `pnpm build:pages` passes, and all assets load under `/dev-engine-landing-pages/monograph/`.
- [x] **Viewport sweep:** 21 viewports (320×568 → 2560×1440, plus landscape phones): no horizontal overflow, broken images, console errors or failed requests.
- [x] **Interaction suite (Playwright): 80/80 passed.**
  - archive: filters and counts, grid/index views, case-study dialog
  - Escape and focus return
  - capabilities accordion
  - process step state
  - type tuner, poster reproducibility
  - journal reader
  - form validation and mailto
  - licence wording
  - cursor on fine pointers only
  - mobile menu, reduced motion, deep link
- [x] **Lighthouse 100 / 100 / 100 / 100**, mobile (LCP 1.1 s) and desktop (LCP 0.3 s).
- [x] **No fabricated claims; credits recorded.**
