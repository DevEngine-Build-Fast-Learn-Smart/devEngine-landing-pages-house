# ROOTED — research & art direction

> Slug: `rooted` · App: [apps/rooted](../../apps/rooted/) · Design #019 · Status: preview
> Compiled 2026-12-09 on a fast track. Only research that was actually completed is recorded here; gaps are listed honestly in §12.

## 1. Brief

- **Business / category:** fictional indoor-plant, planter and plant-care store; compact one-page e-commerce.
- **Audience:** apartment residents, students, young professionals, beginner plant owners, gift shoppers, people greening a workspace.
- **Primary conversion:** configure a plant (size + pot) and add to bag. **Secondary:** plant finder, wishlist, search.
- **Personality:** natural, calm, refined, welcoming, trustworthy.
- **Supplied facts:** name ROOTED, tagline "Bring Life Into Every Space.", all section headlines, palette, font suggestions, BDT market, payment options (bKash, Nagad, Card, Cash on Delivery). Nothing else is claimed.

## 2. Access status (this session)

| Source | Access | How |
|---|---|---|
| Root `memory.md`, `CLAUDE.md`, previous compact stores (#016–#018) | Read | Local repository |
| 21st.dev, uicomet Uilora launch, Uilora templates, ForgeGUI, SceneAI, Kexsio, Design Spells | Loaded (text content only) | Web fetch via a research sub-agent |
| Uiverse | **Failed — HTTP 403** | Not retried |
| Nicely Done library | **Loaded only the sign-in gate**; library screens not visible | — |
| The Sill, Bloomscape, Patch Plants | Loaded (home/menu content) | Web fetch |
| RHS houseplant growing guide + "choosing the best" | Loaded | Web fetch |
| RHS plant pages: Epipremnum aureum, Sansevieria trifasciata, Chlorophytum comosum 'Variegatum', Aloe vera | Loaded | Web fetch |
| RHS plant pages for Monstera, Zamioculcas, Spathiphyllum, Echeveria, Crassula ovata, Haworthia | **Not found** (RHS search ignored the query) | — |
| ASPCA toxic / non-toxic plant pages (10 species checked) | Loaded, except Echeveria (index page 2 not read) and ZZ (not listed) | Web fetch |

Fetches returned page text, not rendered pages, so visual and motion observations about the nine references are limited to what that text describes.

## 3. Nine-reference uniqueness matrix

| Reference | Unique characteristic observed | Design lesson | Original ROOTED application |
|---|---|---|---|
| [21st.dev](https://21st.dev/) | Components are installed into your own repo (shadcn registry, CLI command, "Copy prompt") rather than consumed as a black box | Ship composable, self-owned building blocks | ROOTED reuses the in-repo store layer (Modal, drawers, checkout) from #016–#018 and restyles it — no new UI dependency |
| [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | Positions a large ("700+") component library across web and React Native; no visual detail on the page | Breadth matters less than one coherent system | One token set (palette, radii, arches) drives every component |
| [Uilora templates](https://www.uilora.com/get-started/web/templates) | Templates grouped by named aesthetics ("Brutalism: thick borders and hard shadows", "Goo: gooey, organic landing page") | Name the aesthetic and commit to it | ROOTED's named idea: **"arches and a soil line"** — arched windows for media, a thin rule things grow up from |
| [ForgeGUI](https://forgegui.com/create) | A game-asset generator that lets you upload a UI screenshot as a style reference | A consistent style reference keeps assets coherent | Every frame follows one photo direction: daylight, real leaves, ivory/wood/ceramic surfaces |
| [Uiverse](https://uiverse.io/) | **Not accessible (HTTP 403)** | — | No influence recorded |
| [SceneAI](https://sceneai.art/) | Prompt cards with "Copy Prompt" plus favourite/copy/download actions per tile | Put the main action on the card itself | Cards keep save, quick view and add on the image; finder results carry add/save/details inline |
| [Kexsio websites](https://kexsio.com/websites) | Cards with category chips, sort tabs and tech-stack labels, each with "Open ↗" and "Code" actions | Compact metadata rows make a grid scannable | Product cards show a short fact list (size, pot, care level, pet note) with small icons and text |
| [Design Spells](https://designspells.com/) | A catalogue of small interaction "spells" tagged Easter Egg, Skeuomorphic and similar | Delight lives in micro-interactions, not page length | Light-check tag with a growing meter, stem line-draw, heart pulse on save, step slide in the finder |
| [Nicely Done screens](https://nicelydone.club/library/screens) | Only a sign-in gate and hero screenshots were visible | — | No influence recorded beyond the general one-page-store conventions already in the repo |

## 4. Animation references from root `memory.md`

`memory.md` has **no dedicated list of animation-inspiration websites**. What it does contain, and what was followed:

- The nine-reference list, with Design Spells named for "interaction and motion research … animations, transitions … memorable micro-interactions".
- Conventions: CSS transitions/animations first; no animation library unless it materially helps; respect `prefers-reduced-motion`; reveal content visible by default and arm only below-the-fold items; never hide the LCP image with clip-path or opacity (animate an overlay instead); CSS scroll-driven animation only as progressive enhancement.

ROOTED therefore uses no animation library. The motion system is "grow from the soil line":

- Headline lines rise out of masks.
- An ivory veil lifts off the hero photo; the photo itself is painted from the first frame, so LCP is safe.
- The hero photo settles from 1.08× scale.
- The arched inset grows upward and a stem SVG draws itself.
- Space photos clip in upward on reveal.
- Cards stagger in; the finder steps slide; finder matches stagger.
- Dialogs pop and drawers slide.
- A gentle `view()` drift is applied to collection tiles and a `scroll()` lift to the hero arch, where supported.
- There are no looping animations, falling leaves or particles. Everything is disabled under reduced motion.

## 5. Plant-retail observations

- **The Sill:** discovery runs through menu collections, not facets: "Best for Beginners", "Low-Light", "Pet-Friendly", sizes Small / Medium / Large & Giant. Cards offer "Choose your planter style & color".
- **Bloomscape:** collections for low light, low maintenance and pet-friendly; cards show size codes (XS–XXL) and pot colours.
- **Patch:** menu headings for light level, height, care level, child- and pet-friendly, and room type; pots are filtered by colour, price and size, e.g. "Medium pots (15–20cm)".
- **Lesson:** shoppers discover by light, size, care and pets, and pot choice is part of the plant purchase. ROOTED puts these into one compact finder and one quick-view configuration, rather than a sidebar.

## 6. Size and pot model

- **Sizes:** Mini / Small / Medium / Large, with per-species sample height ranges. Heights are measured from the soil line, excluding the pot; trailing plants show trail length.
- **Pots:** Plant only / With nursery pot / With ceramic pot, priced as add-ons. The ceramic price scales with plant size, and the finish (Stone, Ivory, Terracotta, Charcoal, Sand) appears only with ceramic.
- **Distinguishing the measurements:** the quick view shows three cells — Plant height, "Arrives in" nursery pot size, and an Overall note — so plant size, pot size and displayed height are never confused.

## 7. Light and care data rules

- Light is only stated where an RHS page supports it:
  - Pothos: full or bright filtered light; listed for low light.
  - Snake plant: bright filtered light, avoid full summer sun; listed for low light; tolerant of neglect.
  - Spider plant ('Variegatum'): partial shade; tolerant of a wide range of conditions; listed for low light.
  - Aloe: full sun; cool, bright locations.
- Other species show "Not verified". **The plant finder never matches them**, and says so.
- Care levels:
  - Snake and spider plant are "Beginner Friendly" (RHS: tolerant of neglect / of a wide range of conditions).
  - Pothos is "Easy Care" (RHS low-light and fluctuating-temperature list).
  - Jade is "Easy Care" (RHS "best easy-care succulent").
  - All others are "Not rated".
- Watering:
  - General guidance is used everywhere: check first, water when the surface of the compost is dry, and a drier pot feels lighter (RHS growing guide).
  - Species notes are added only where the RHS page gives them: aloe moderate in growth and sparing otherwise; snake plant well-drained and protected from excess wet; pothos and spider plant moist but well-drained.
- **Bangladesh:** no seasonal calendar was copied. Care text says to watch the plant rather than the calendar, because light, airflow and temperature differ between homes (including Dhaka apartments). Aloe's RHS "winter" note is phrased as "when it is not actively growing".

## 8. Pet-safety approach

| Species | ASPCA status shown | Basis |
|---|---|---|
| Monstera deliciosa | Toxic to dogs & cats (insoluble calcium oxalates) | "Cutleaf Philodendron" page |
| Sansevieria trifasciata | Toxic (saponins) | "Snake Plant" page |
| Epipremnum aureum | Toxic (insoluble calcium oxalates) | "Golden Pothos" page |
| Spathiphyllum | Toxic (insoluble calcium oxalates) | "Peace Lily" page |
| Chlorophytum comosum | Non-toxic | "Spider Plant" page |
| Aloe vera | Toxic (saponins, anthraquinones) | "Aloe" page |
| Crassula (argentea/ovata) | Toxic (principle unknown) | "Jade Plant" page |
| Haworthia species | Non-toxic | "Haworthia" page (plus "Zebra Haworthia") |
| Zamioculcas zamiifolia | **Not verified** | Not listed by ASPCA |
| Echeveria | **Not verified** | Not confirmed |

- The ASPCA caveat is reflected in the UI: the list "is not meant to be all-inclusive".
- Unverified plants show the brief's exact text: "Pet suitability not verified. Keep plants out of reach and check species-specific guidance."
- No veterinary advice is given.

## 9. Real-image sourcing

- 34 real Unsplash photographs, retrieved 2026-12-09 and encoded locally (AVIF + WebP).
- Product frames show the actual species: ZZ shows ZZ, aloe shows aloe, and so on. Genus-level items (Echeveria, zebra-type Haworthia) are labelled as genus-level.
- A variegated Monstera cultivar photo and a misidentified "aloe" (actually a haworthia-like rosette) were rejected.
- Every frame was checked at full size for brand marks. Rejected: a branded soil bag, and two desk shots with a visible computer logo.
- See `ASSET_CREDITS.md § rooted` for the remaining licence-confirmation step.

## 10. Original ROOTED design decisions

- **Palette:** the brief's palette — ivory and forest lead; sage and leaf accents; terracotta only for pet warnings and the saved-heart state.
- **Type:** Cormorant Garamond for display (uppercase with italic accents) and botanical names (italic); Manrope for UI and numbers; DM Sans for body text. Inter was not added, to avoid a fourth font.
- **Wordmark:** "ROOTED", with an italic doubled "OO" resting on a short soil line, plus a seed-and-roots symbol as the secondary mark.
- **Composition:**
  - An asymmetric hero: a large arched photo, an overlapping arched inset, a light-check tag and a drawn stem.
  - A bento collection grid with one tall arched tile.
  - Arched product cards.
  - A forest band for spaces.
  - A sticky finder card beside sourced care primers.
  - An arched forest newsletter flowing into the footer.

## 11. Responsive and accessibility notes

- **Widths:** checked by script at 320, 360, 375, 430, 768, 1024, 1920 and 2560 px. Page width equals viewport width at every size; the filter tabs scroll inside their own track.
- **Small screens:** the header compacts below 420 px; the quick view stacks and its add button takes a full row below 380 px.
- **Dialogs:** native `<dialog>` with focus trap and restore, and Escape to close.
- **Options:** radios with text labels, so selection never relies on colour alone.
- **Care:** written as text; icons are decorative.
- **Feedback:** a live region announces bag and wishlist changes, and the finder moves focus to each new step.

## 12. Limitations

- Visual and motion study of the nine references was text-only. Uiverse was blocked (403) and the Nicely Done library sat behind a login.
- RHS species pages for six plants were not found, so their light and care rating stay "not verified".
- The Unsplash licence line could not be read for 33 of 34 photos because of an HTTP 429 rate limit (one confirmed: nKyN0Lfy-1w). All 34 resolved to free `images.unsplash.com` URLs, not `plus.unsplash.com`. Re-check the photo pages before commercial distribution.
- No Lighthouse run was done in this fast-track build.

## 13. Name check

Not performed in this fast-track build. "Rooted" is a common English word and is likely used by existing plant businesses, so a trademark search is needed before any commercial use of the name.
