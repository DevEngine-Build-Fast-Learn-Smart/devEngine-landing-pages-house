# ROAST & RITUAL (Design #017): Design Research

Fetched on 2026-12-09 with WebFetch (text extraction, so no screenshots or rendered motion), with WebSearch as a supplement. No logins were attempted and no blocks were bypassed. Everything below is an abstract pattern. No layout, copy, asset or code is copied.

## 1. Access summary

| # | URL | Status observed | Pages inspected |
|---|---|---|---|
| A1 | https://21st.dev/ | Readable | Home, /community/components (full category index) |
| A2 | https://launches.uicomet.com/products/uilora-bc1Uu | Readable | Product listing page |
| A3 | https://www.uilora.com/get-started/web/templates | Readable (templates have "Ultimate" paid badges) | Templates index |
| A4 | https://forgegui.com/create | Readable (marketing page; the gallery seems to load client-side) | /create |
| A5 | https://uiverse.io/ | **403 Forbidden** (same as the earlier audit) | None |
| A6 | https://sceneai.art/ | Readable | Home |
| A7 | https://kexsio.com/websites | Readable (Next.js app, text present) | Websites gallery |
| A8 | https://designspells.com/ | Readable | Home feed (spells #337–356) |
| A9 | https://nicelydone.club/library/screens | **Sign-in wall** (Google/email). Not bypassed | Auth page only |
| B1 | https://bluebottlecoffee.com/ | **403 Forbidden** (home and /collection/coffee) | WebSearch snippets only (brew guides, product titles) |
| B2 | https://www.stumptowncoffee.com/ | Home readable. **429** on /products/evergreen and /collections/coffee | Home |
| B3 | https://onyxcoffees.com/ | Readable, **but likely not the official Onyx Coffee Lab site** (see note) | Home, /collections/coffee, one product |
| B4 | https://www.fellowproducts.com/ | Readable | Home and mega-menu |
| B5 | https://arabica.coffee/ | 301 redirect to https://arabica.com/, which is readable | arabica.com home |

**Onyx note:** WebSearch and Wikipedia give the official domain as **onyxcoffeelab.com**. onyxcoffees.com showed 50%-off prices on everything (for example, a chocolate bar for "$120, was $240"), the cards had no tasting or roast data, and it gave a Delaware address. Onyx is based in Rogers, Arkansas. Treat it as a likely look-alike storefront. It is not a source of good practice, and I did not inspect onyxcoffeelab.com.

## 2. Reference uniqueness matrix (final: what was actually built)

The research pass suggested more ideas than a compact one-page store needs. Some were dropped, either because they conflicted with the brief's honesty rules (origin, process and subscription claims) or because one strong moment beats several. The right-hand column lists only what shipped.

| Reference | Unique characteristics observed | Design lesson | Original ROAST & RITUAL application |
|---|---|---|---|
| 21st.dev | A very large block taxonomy that separates marketing blocks (heroes, stats, steppers) from UI components (dialogs, drawers, tags). Each comes with a live preview and its source. | Each section is one block with one job, and motion is saved for the moment that matters. | Six single-purpose sections. The one hero moment is an espresso-coloured veil that lifts off a full-bleed photo while the headline rises line by line. The photo itself is never hidden. |
| UIComet Launches (Uilora listing) | A plain directory where every card has the same metadata row (logo, name, one tag, one line). | Calm, identical metadata rows make many items quick to compare. | Every product card has the same order: "collection · format" meta line, serif name, roast meter, at most two note chips, then price with the default option. No origin or process claims appear. |
| Uilora templates | Templates named by one committed style family (Brutalism, Kinetic, Chrome Liquid…). | Commit to one visual idea. | The idea is "warm editorial coffee house": espresso darks, cream and oat grounds, DM Serif Display in capitals, IBM Plex Mono labels, and a single gold accent on dark and copper accent on light. There is no marquee or kinetic type. |
| ForgeGUI /create | Numbered "How it works" steps and a six-card feature grid. | Numbered steps lower the barrier to learning something new. | The Brew section has four numbered tabs (01 to 04: Espresso, Pour Over, French Press, Cold Brew). Each tab has roast, grind and ratio chips, three suggested products and an action that filters the grid by that method. |
| Uiverse | 403. Not observed. | None. | None. |
| SceneAI | Trending and recent tabs, a "fresh drops" tag and an email early-access band. | Give the newsletter a reason to exist. | "STAY A LITTLE LONGER." offers brewing notes and recipes, not discounts or drops. It is clearly labelled as a demo, and nothing is stored or sent. |
| Kexsio /websites | Category chips (what to show) kept separate from sort tabs (what order). | Use chips for category and always show the result count. | The All / Beans / Ground & Instant / Brewing chips use `aria-pressed`, and a live count reads "15 products in all collections". A dismissible brew-method pill appears when filtering from the Brew tabs. There is no sort, because 15 products don't need one. |
| Design Spells | A curated feed of single micro-interactions (hold-to-like, morphing highlights, sheet transitions). | One small, memorable detail beats many generic animations. | When you add to the bag, the badge count gives a short pulse and the quick-view button changes to "Added to bag ✓". Drawers slide in on a shared easing curve. All of this is disabled under reduced motion. |
| Nicelydone | Sign-in wall. Not observed. | None. | None. |

## 3. Coffee brand observations

**Blue Bottle**: 403 on direct fetch, so this comes from search snippets only.
- Pages seen in search results: brew-guides index, Nel Drip, cold brew and single-origin espresso guides, plus product pages (Signature Blends Trio, Giant Steps, Playlist, Winter Coffee Set).
- Tasting notes: three short descriptors per coffee (for example cocoa, toasted marshmallow and graham cracker).
- Brewing guidance: each guide gives grind size (medium, very coarse, extra-fine), dose, water and time.
- Subscriptions: subscriptions are named by taste (single-origin vs balanced). Free shipping on subscriptions is highlighted. Seasonal gift sets and trios exist.
- Roast level: no roast-level presentation was observable.
- Patterns to adapt: (1) exactly three tasting notes per coffee; (2) a recipe card per brew method that has grind, dose, water and time as structured fields.

**Stumptown**: home readable; collection and PDP returned 429.
- Navigation: Shop, Subscribe, Locations, Learn and Gift Guide, plus a coffee quiz.
- Product cards: a **numeric roast level** (for example 3 vs 7), about four tasting notes, and Single Origin / Blend / Holiday Exclusive tags.
- Variants and purchase: sizes 12oz / 10.5oz / 5lb, with a **one-time vs subscribe toggle** at frequencies from 1 to 8 weeks.
- Merchandising: Featured is tabbed into Best sellers / Merch / Gear. Bundles pair coffee with gear. Free-shipping thresholds appear in banners.
- Grind options could not be checked because the PDP was blocked.
- Patterns to adapt: (1) a numeric roast step shown as text, which works without colour; (2) subscribe-and-save chosen at card or quick-view level with a frequency select.

**Onyx (onyxcoffees.com)**: readable, but probably not official (see section 1).
- Category grid with counts, coffee kept separate from equipment, a subscription collection and box sets.
- The cards showed only image, name and price, with no roast or notes. Size was buried in product names ("5lb - Wholesale").
- Lesson (as an anti-pattern): don't put variants in product titles and don't hide flavour information.

**Fellow**: readable.
- Mega-menu by equipment type (Kettles, Grinders, Espresso, Drinkware, Bundles, Coffee + Tea, Academy).
- Cards show image, name and price. Finish variants have evocative colour names (for example a walnut finish).
- "Bundle + Save" lists explicit savings. The "Academy" holds how-tos (dial in grind, pour-over, French press, cold brew).
- Gifting: gift guides by moment and by price, gift box plus note as an add-on, digital gift cards and a corporate gifting link. Coffee is offered as a weekly text "drop" rather than a classic subscription.
- Patterns to adapt: (1) gear finishes as labelled swatches, each with a visible name; (2) a "gift wrap + note" option in the cart drawer.

**% Arabica (arabica.com)**: readable.
- A brand and stores site with no shop on the homepage: Philosophy, Design, Sourcing, Locations, Stories, a "Kyoto Time" clock and an EN/JA toggle.
- Visual style: large photography, short uppercase labels and arrow CTAs.
- The sourcing story is told with one proof point ("tasted a thousand coffees, kept thirteen").
- Patterns to adapt: (1) a quiet editorial campaign band built on a single quantified sourcing claim (in our own fictional words); (2) small uppercase eyebrow labels with arrow links.

## 4. Motion direction (from root memory.md)

Root `memory.md` has **no dedicated animation-reference section**. Motion guidance comes from:
- §3, which says to use CSS transitions and animations first and to reach for Motion or GSAP only when they materially improve the result;
- §5, the reference list, which points to 21st.dev for animated heroes, SceneAI for animated sections and Design Spells for interaction and motion;
- lessons recorded in earlier projects (FORME LIVING's motion system and the LCP and reveal rules).

How it shaped this design:
- **No animation library.** No app in the repository uses one, and everything here works in CSS plus one IntersectionObserver hook.
- **LCP-safe hero.** The hero photo paints at once. An espresso veil above it lifts away (`scaleX` 1→0), and the eyebrow, headline lines, lede, CTAs and the pour-over card rise in a 60–460 ms stagger.
- **Progressive scroll motion.** A slow drift on the hero photo (`animation-timeline: scroll()`) and a parallax lift on the inset story photo (`view()`) are wrapped in `@supports`, so browsers without support simply show static images.
- **Reveal defaults to visible.** `useReveal` only arms `[data-reveal]` elements below the fold, and cards and principles stagger in through `--i`. When a filter changes, the grid re-keys and the cards rise in again.
- **Interaction details.** Nav underlines grow from the left, buttons lift by 2 px, card photos zoom slightly, the quick-view button slides up on hover (it is always visible on touch), the brew-tab underline sweeps across and brew panels fade in.
- **Overlays.** Dialogs pop in, drawers slide from the right (the mobile menu slides from the left), and every overlay has an exit animation (the shared `is-closing` pattern).
- **Reduced motion.** Under `prefers-reduced-motion: reduce`, all of the above is switched off. Reveal does nothing, and programmatic scrolling becomes instant.

## 5. Coffee-commerce UX: what was applied

- **Applied:**
  - Grind (Whole Bean / Coarse / Medium / Fine) and pack size are real radio groups inside `fieldset` + `legend`. Grind is hidden for instant coffee and gear. COLD BREW CLUB shows "Coarse only".
  - The quick-view price updates when the pack size changes.
  - Each bag line is keyed by product + pack + grind, so the same coffee with a different grind is a separate line.
  - The roast meter shows filled steps and always states the level in text (for example "Medium-Dark", or "Decaf · medium").
  - Cards show at most two note chips; quick view shows all of them.
  - Quick view acts as the product page.
  - The bag drawer has quantity steppers, line totals, subtotal and a confirm-to-clear step.
  - A polite live region announces "Added to your bag".
- **Adapted:** research suggested a 5-step roast meter. A 4-step scale (Light → Dark) matches the brief's roast list better, and Decaf is labelled separately.
- **Deliberately not applied:** subscribe-and-save, origin facts (region, process, altitude), free-shipping progress bars and gift notes. The brief forbids subscription and origin claims, and the rest is out of scope for a compact page.

## 6. Final product names
NIGHT SHIFT was renamed **LONG EVENING** and DAILY GRIND was renamed **HOUSE GROUND** because of the clashes below. COLD BREW CLUB was kept, because the only clash is a defunct listing.

## 7. Name check (quick check, not legal advice)

| Name | Finding | Risk |
|---|---|---|
| ROAST & RITUAL | No major brand found. One unverified small page (roast-ritual.pages.dev, "Bushwick, Brooklyn") uses the name. Separately, **Ritual Coffee Roasters** (San Francisco) is a well-known roaster with a "Ritual" trademark held by Ritual Coffee Roasters, LLC ([Wikipedia](https://www.wikipedia.com/wiki/Ritual_Coffee_Roasters), [Justia](https://trademark.justia.com/owners/ritual-coffee-roasters-llc-2007695)). | Low–moderate for a fictional demo. Keep "Roast &" in the name and avoid "Ritual Coffee Roasters" wording. |
| NIGHT SHIFT | **Clear clash.** Used as a blend name by several roasters, including Cat & Cloud ([Clive listing](https://clivecoffee.com/products/night-shift-3)) and Big Shoulders ([joe.coffee](https://joe.coffee/marketplace/product/night-shift-aec1f473/)), plus Incognita. | Recommend renaming (for example "LATE LIGHT" or "AFTER HOURS NO. 02", after checking those too). |
| DAILY GRIND | Extremely common café and shop name worldwide (generic pun). No single major owner was found in a quick search. A similar "The Dally Grind" sells on [Cratejoy](https://www.cratejoy.com/products/bthe-dally-grind-cold-brew-coffee-concentrate-subscription-bthedallygrind). | Generic but heavily used. Consider renaming for originality. |
| COLD BREW CLUB | A product of that exact name is listed on [Cratejoy](https://cratejoy.com/products/cold-brew-club), and its subscription is marked unavailable. | Minor. Consider "Cold Steep Club" or similar. |
| BRIGHT SIDE | No exact match found. Near matches: "Brightside Blend" by a small roaster, and "Bright Blend" (Kuma). | Low. |
| POUR SET | Generic. Many brewing "sets" exist (for example WatchHouse "The House Press Set"). | Low. |
| HOUSE NO. 01, ORIGIN NO. 04, PRESS NO. 01 | No exact matches found. Origin Coffee (UK) is a real roaster, so "ORIGIN NO. 04" is generic but shares a word with it. | Low. |
| SLOW MORNING, EASY DECAF, QUICK RITUAL, DRIP FORM | No matching coffee products found. | Low. |

## 8. Photography
- All 36 crops are real photographs from Unsplash, licensed under the Unsplash License. Credits are in `ASSET_CREDITS.md#roast-and-ritual`.
- Every frame was checked on contact sheets.
- Rejected: any visible brand on packaging, mugs or glassware. This included a Blue Bottle bag, a Stumptown bottle, and Hario-marked servers that originally appeared on POUR SET and DRIP FORM and were replaced.
- I preferred pre-2024 uploads to reduce the risk of AI-generated images.
- Photos are presented as illustrative. Alt text describes the photograph, not a ROAST & RITUAL product, and quick view says "Illustrative photography. Not the actual product or packaging."

## 9. Limitations

- WebFetch returns extracted text, so I could not observe motion, hover states, colour or typography directly. Interaction notes come from page text and component names.
- **Blocked:** Uiverse (403), Nicelydone (sign-in), Blue Bottle (403; covered only through search snippets) and Stumptown PDP/collection (429; home only). Stumptown grind options and Blue Bottle roast display were not verified.
- **onyxcoffees.com** appears not to be Onyx Coffee Lab's official site. The official onyxcoffeelab.com was not inspected.
- The name check is a handful of web searches. I did not search trademark databases (USPTO/EUIPO).
