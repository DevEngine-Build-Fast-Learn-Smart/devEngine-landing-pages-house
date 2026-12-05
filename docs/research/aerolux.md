# AEROLUX — research & art direction

> Slug: `aerolux` · App: [apps/aerolux](../../apps/aerolux/) · DevEngine design #005 · Status: preview
> Research date: **2026-12-05**. A source is recorded as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed.

## 1. Brief

- **Category:** luxury travel and hospitality. AEROLUX is a fictional international brand curating private islands, coastal villas, boutique hotels, mountain lodges and wellness retreats.
- **Tagline:** "Beyond the Ordinary. Into the Extraordinary." Supporting line: "A world of extraordinary stays, remarkable destinations, and unforgettable experiences."
- **Audience:** luxury and honeymoon travellers, affluent families, wellness travellers, and design-conscious guests.
- **Conversions:**
  - **Primary:** reservation inquiry.
  - **Secondary:** discover destinations, explore stays, preference-based discovery, journal, newsletter.
- **Personality:** refined, serene, warm, personal, adventurous, timeless.
- **Not claimed:** no real properties, partners, operators, staff, reviews, ratings, awards, certifications, availability, real-time pricing, bookings, payments or email delivery.

## 2. Sources visited

Method: automated text fetches (WebFetch) with no JavaScript execution. Layout, imagery, motion and mobile behaviour were **not** seen directly. Motion notes come from control labels and markup only. When a site returned a 403 or timed out, one inner page was tried and then the site was left alone.

### Hospitality references

| # | Source | Access | Observations (principles only) |
|---|---|---|---|
| 10 | [Aman](https://www.aman.com/) · /destinations · a resort page | ✅ readable | **Destinations:** grouped region → country → property, with no filters, search or map. **Cards:** name · location · status label (e.g. "Opening 2028") · short description · "Discover more", and **no price**. **Resort page:** a sub-nav (Gallery, Accommodation, Experiences, Dining, Wellness, Getting Here…). **Booking:** a header **Reserve** link opens a separate flow; phone and email are offered alongside. **Exclusivity:** scarcity and privacy language, sparse copy. |
| 11 | [Soneva](https://soneva.com/) · a resort page | ✅ readable | **Portfolio:** small, presented by character and audience rather than geography. **Booking:** the most explicit in the set, with a persistent **Book** in the header and a **hero booking bar** (Destination · Dates · Guests); the same panel repeats near the footer. **Experiences:** in tabs (image, heading, blurb, CTA). **Voice:** reflective fragments, privacy framed as "being unseen". |
| 12 | [COMO Hotels](https://www.comohotels.com/) | ❌ 403 | Blocked on the homepage and /destinations. Not reviewed. |
| 13 | [Mr & Mrs Smith](https://www.mrandmrssmith.com/) · a listing · a hotel page | ✅ readable | **Global booking bar:** Destination · Dates · Guests. **Collections:** themed (spa, private pools, beach…). **Listing:** amenity filters, sort Recommended / Price low–high / high–low, result count. **Card:** image carousel · name · location · perk · "from" price · "View hotel". **Hotel page:** anchor nav, "Need to know" block, facilities, location. |
| 14 | [Six Senses](https://www.sixsenses.com/) | ❌ 403 | Blocked on the homepage and the hotels listing. Not reviewed. |
| 15 | [One&Only](https://www.oneandonlyresorts.com/) | ❌ timeout | Unreachable (three 60 s timeouts). Not reviewed. |
| 16 | [Rosewood](https://www.rosewoodhotels.com/) · a hotel page | ✅ readable | **Hotel finder:** filters by **region**, **setting** (City, Mountain, Coastal, Countryside) and **offering** (spa, kids, private dining…). **Reserve:** in the header and under the hero, opening a destination selector. **Hotel page:** sub-nav (Our Story, Gallery, Amenities, Location…); accommodation grouped by category; experience cards with a category tag. **Motion:** hero carousel with Previous/Next and **Pause/Play**. **Editorial:** "Recent Stories", "Discovery Journeys". |

### DevEngine reference library (re-checked)

| Source | Access | Relevance |
|---|---|---|
| 21st.dev | ✅ | **Registry:** a component registry (heroes, inputs, dialogs). General vocabulary for the booking bar and dialogs. |
| UIComet · Uilora | ✅ | A vendor listing ("700+ animated components"). No travel content. |
| Uilora templates | ✅ | **No travel or hospitality category.** Templates are on the paid plan. Nothing used. |
| ForgeGUI | ✅ | A game-asset generator; not relevant. |
| Uiverse | ❌ 403 | Not reviewed. |
| SceneAI | ✅ | **Titles only:** prompt titles such as "Airlines Hero Section" and "Curved Image Gallery" (paid content). Not opened, nothing used. |
| Kexsio | ✅ | **Travel category:** one "Travel Service" item; no hotel or resort items. Names only. |
| Design Spells | ✅ | **Transitions:** smooth transitions while browsing looks, sheet transitions, and a highlight that morphs into search. These informed the crossfading destination panel and the sheet dialogs. |
| Nicelydone | 🔒 sign-in | Not reviewed. |

## 3. Answers to the research questions (from the readable sources)

- **Exclusivity:**
  - **Flagships** omit prices and use scarcity and privacy language with very short copy.
  - **Aggregators** show "from" prices and lean on curation and perks.
  - **AEROLUX** sits between the two: calm, sparse copy, with illustrative "from" rates kept small and labelled.
- **Destinations:**
  - **Large portfolios** go region → country → property.
  - **Small portfolios** go by character.
  - **AEROLUX** has six destinations, each with its own character line, coordinates and colour of photography.
- **Finding a property:**
  - **Flagships:** browse menus.
  - **Rosewood:** filters by region, setting and offering.
  - **Smith:** amenity filters, price sort, collections and destination search.
  - **AEROLUX** combines search, destination, property type, experience, price band and sort, all over local data.
- **Card fields:** image · name · location · one line · soft CTA. Optional: "from" price, perk/tag, status.
- **Property page order:** hero → overview → accommodation → experiences/dining/wellness → location/practical → booking → related, often with an anchor sub-nav.
- **Booking entry points:**
  - **Always:** a persistent header "Reserve/Book".
  - **Date/guest bars:** only where inventory is small (Soneva) or on aggregators (Smith).
  - **Inquiry routes:** phone and specialist contact are offered alongside self-serve booking.
- **Experiences beyond accommodation:** wellness and dining are top-level at every readable brand, shown as image + short heading + blurb + CTA, often in tabs.
- **Motion:** hero carousels (with pause/play), tabbed image sets, lazy-loaded imagery.
- **Mobile:** not observable from text fetches. AEROLUX's mobile design is our own decision (see §8).

## 4. Reference matrix

| Observed principle | Seen at | AEROLUX's own form |
|---|---|---|
| Persistent "Reserve" in the header | Aman, Rosewood, Soneva | **Reserve:** "Plan your escape" in the header (desktop) and a pill shortcut on mobile; both scroll to the inquiry. |
| Hero booking bar (Destination · Dates · Guests) | Soneva, Smith | **Hero bar:** a compact "Plan your escape" bar on the hero (desktop/tablet) that **pre-fills the inquiry**. It never claims availability. |
| Filters by region / setting / offering, plus sort | Rosewood, Smith | **Stays:** search plus destination, property type, experience type and an illustrative price band, with sort (Featured / Price ↑ / Price ↓ / A–Z). Per-option counts, a result count, active state, "Clear all" and an empty state with reset. |
| Card: image · name · place · line · soft CTA | Aman, Smith | **Card:** image with a hover reveal of a second image · name · destination & country · type · capacity · "from $X / night · illustrative" · amenities · "Explore property". Cards vary in size (feature, tall and standard). |
| Property sub-sections | Aman, Rosewood, Smith | **Detail panel:** a side panel with a gallery (prev/next, thumbnails, keyboard), overview, highlights, amenities, accommodation, sample rate and check-in/out, "Request this stay" (pre-fills the inquiry), and a deep link `#stay/<id>`. |
| Experiences in tabs | Soneva, Rosewood | **Experiences:** a five-panel expanding gallery on desktop and a swipeable strip on mobile; "Explore" filters the stays by experience. |
| Status labels, no ratings | Aman | **Labels:** "Conceptual property" and "Illustrative rate"; no stars or reviews anywhere. |
| Phone / specialist alternatives to booking | Aman, Soneva, Smith | **Inquiry:** an honest summary plus "Copy summary"; a mailto draft appears only if a real address is configured (none is). |

## 5. Original creative direction

- **Concept: "the horizon line".** Every journey starts with a horizon.
  - **Wordmark:** the O is replaced by a half-sun resting on a line.
  - **Section markers:** a short gold rule.
  - **Destinations:** indexed 01–06 with real regional coordinates as quiet labels.
  - **Contours:** topographic lines texture the deep-ocean bands.
- **Typography:**
  - **Fraunces Variable:** optical sizing and weight; light 300–380 weights for destination headlines, italic for warmth.
  - **Geist Variable:** interface, metadata and prices.
  - **Licence:** both SIL OFL 1.1, self-hosted via Fontsource.
  - **Distinct from the earlier designs:** FORMA uses Cormorant/Manrope, NEXORA Space Grotesk/Inter, VELORA Bodoni/DM Sans, MONOGRAPH Archivo/Instrument Serif/Plex Mono.
- **Colour (refined from the brief):**
  - **Base:** ivory `#F5F2EA`, sand `#E8DFD0`, stone `#C7BBA9`, deep ocean `#142E35`, teal `#193B42`, charcoal `#242522`.
  - **Accents (graphic only):** gold `#A98E64`, terracotta `#B97962`, sage `#829083`.
  - **Text-safe variants:** gold-ink `#7D6743`, terra-ink `#8D5440`, sage-ink `#5F6D61`, muted `#5C605A`, mist `#A9B4AD` on ocean.
  - **Contrast fix:** the brief's grey `#747873` was 4.0:1 on ivory and is replaced by `#5C605A` (5.7:1).
- **Layout:**
  - **Bleed:** full-bleed cinematic bands alternate with ivory editorial sections.
  - **Grids:** asymmetric 12-column grids, varied image ratios (4:5, 3:2, 16:9, 21:9) and generous whitespace.
  - **Cards:** rounded corners are used only for chips and steppers. Cards and images stay square-edged.
- **Motion:**
  - **Hero:** the photograph settles from a slight zoom; headline lines rise in turn.
  - **Images:** an ivory veil lifts off section images as they settle.
  - **Destinations:** the panel crossfades between destinations.
  - **Cards:** on hover, a card's second image crossfades in.
  - **Other:** gentle parallax on two cinematic bands, side-panel and sheet dialogs.
  - **Reduced motion:** everything is disabled.

## 6. Page structure (18 sections)

1. Announcement bar (rotating, pauses on hover/focus, dismissible)
2. Navigation: transparent over the hero, then solid ivory; destinations mega-menu; search dialog; Plan your escape; mobile overlay
3. Cinematic hero with art-directed image, plus the Plan-your-escape bar
4. Introduction ("Travel is not simply where you go…")
5. Destination discovery: an index plus a crossfading feature panel; selection filters the stays
6. Curated stays: search, filters, sort, counts, empty state
7. Featured property: Azure Cay editorial with a varied gallery
8. Property detail panel (all six properties)
9. Signature experiences (five)
10. "A journey, personally curated": preference-based discovery
11. Why AEROLUX (four principles)
12. Destination storytelling (six chapters)
13. The AEROLUX Journal (five articles, reader dialog)
14. Guest perspectives: labelled illustrative travel notes
15. Reservation inquiry
16. Newsletter ("Letters from elsewhere")
17. Final CTA
18. Footer with the DevEngine licence notice

## 7. Asset plan

- **Photography:** licensed from Unsplash / Pexels. Every page's licence wording is checked; Unsplash+ is excluded; photos with logos, signage or names of real hotels are rejected. Files are generated by `apps/aerolux/scripts/build-images.sh`, and full credits are in ASSET_CREDITS.md.
- **Original work:** the wordmark, horizon mark, contour motif, line icons, favicon and OG image (a screenshot of the page).
- **Video:** none. The brief allows it only when necessary; a static hero is faster and fully reduced-motion safe.

## 8. Responsive plan

- **320–599:**
  - **Hero:** portrait image; the booking bar is replaced by a single CTA pair.
  - **Destinations:** a swipeable tab strip above the panel.
  - **Stays:** filters collapse into a "Filters" sheet; cards stack.
  - **Experiences:** a swipeable strip.
  - **Inquiry:** fields stacked, with the summary after the form.
- **600–1023:** two-column stays grid, tablet booking bar (two rows), destination index above the panel.
- **1024+:** desktop navigation with the mega-menu, a side-by-side destination index and panel, a three-column varied stays grid, the inquiry with a sticky summary.
- **1920+:** content capped at 92rem (images up to 120rem), readable line lengths and a balanced booking bar.

## 9. Licensing & attribution notes

- **Fictional properties:** the photos show real places but illustrate fictional properties. Each property is labelled "Conceptual property", and each rate "illustrative".
- **Paid template:** the Unsplash/Pexels commercial-distribution caveat (see ASSET_CREDITS.md) applies before bundling these photos.
- **Contact:** `site.inquiryEmail` is intentionally empty; no address is invented.

## 10. QA log (2026-12-05)

- [x] **Static checks:** `lint`, `typecheck` and `build` pass. `pnpm build:pages` passes, and all assets load under `/dev-engine-landing-pages/aerolux/`. A direct deep link and a refresh (`#stay/kiso-house`, `#experiences`) both work.
- [x] **Viewport sweep:** 21 viewports (320×568 → 2560×1440, plus landscape phones): no horizontal overflow, broken images, console errors or failed requests.
- [x] **Interaction suite (Playwright): 117/117 passed.**
  - announcement, header states, mega-menu
  - destination selection, clear and toggle
  - search by name, region and category, with empty state and reset
  - every filter and the combined filters, counts, clear all
  - all four sorts
  - property panel: gallery buttons, thumbnails, keyboard, next stay, Escape, focus return, hash
  - "Request this stay" pre-fill
  - inquiry validation: required fields, past dates, check-out ≤ check-in, capacity, rooms ≤ adults, email
  - steppers and caps, preferences, honest summary, copy summary, no mailto without a configured address
  - hero bar validation and pre-fill
  - experience → stays filter
  - concierge matching, capacity, reset
  - chapters sync, journal reader, notes disclosure
  - newsletter honesty
  - search dialog
  - licence wording, anchors, back to top, images
  - mobile: menu, filter sheet, panel width, destination strip, inquiry width
  - reduced motion; deep links and refresh
- [x] **Lighthouse:** mobile 99 / 100 / 100 / 100 (FCP 1.1 s, LCP 2.0 s); desktop 100 / 100 / 100 / 100 (LCP 0.5 s).
- [x] **No fabricated claims:** properties labelled conceptual, rates labelled illustrative, no ratings or reviews, and the inquiry and newsletter are honest about being a demo.
