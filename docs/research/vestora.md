# VESTORA — research & art direction

> Slug: `vestora` · App: `apps/vestora` · DevEngine design #009 · Status: research, 2026-12-06
> A source counts as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed. Pages were read as text with WebFetch. Where WebFetch returned nothing useful, a plain `curl` request (default client, no spoofed browser headers) was used to check the HTTP status and read any server-rendered HTML. **Images and video were not seen**, so visual observations come only from alt text, captions, filenames and inline styles. Homepages only, unless stated. No search, listing, enquiry or account flows were entered.

**Brief summary**

- **Category:** real estate and property development. VESTORA is a **fictional** brand. It has no real listings, agents, offices, developments, transactions or prices.
- **Tagline:** "Spaces That Shape Tomorrow."
- **Audience:**
  - buyers and renters looking for a considered home
  - sellers weighing an appraisal
  - prospective buyers in a new development
  - DevEngine buyers evaluating a property landing-page design
- **Conversions (all demo-only):** find and save a property, request a viewing (primary), explore a new development, and send a seller enquiry.
- **Personality:** refined, architectural, credible, discreet. Quietly confident, never salesy.

**Key findings**

- **Search is the hero.** Every accessible brokerage homepage (The Agency, Compass, Douglas Elliman) puts a search entry or a "start your search" CTA in the first viewport, with Buy / Rent (and often Sell) as the first choice.
- **Search fields take more than places.** The Agency and Compass both accept a listing ID or MLS number as well as a location. So VESTORA's reference numbers (`VS-014`) should be searchable.
- **Homepages show little data.** Accessible luxury homepages show few listings and almost no specs: The Agency's featured cards carry only name, locality and price, and Compass and Elliman show no listings at all. Discovery happens on separate results pages.
- **The two high-volume portal sources were bot-walled:** Zillow and its help article. The map/list evidence below therefore comes from Baymard's published research, labelled as secondary.
- **VESTORA's opportunity:** as a single fictional portfolio of about 12 properties, it can put a working, calm search with synced map, saved properties, comparison, property detail and a viewing request on one page. It stays restrained enough to feel luxurious.

---

## 1. Research date

**2026-12-06.** All access checks and observations were made on this date. The live sites may change after it.

## 2. Reference URLs

**DevEngine design references (brief §2.1)**

1. https://21st.dev/
2. https://launches.uicomet.com/products/uilora-bc1Uu
3. https://www.uilora.com/get-started/web/templates
4. https://forgegui.com/create
5. https://uiverse.io/
6. https://sceneai.art/
7. https://kexsio.com/websites
8. https://designspells.com/
9. https://nicelydone.club/library/screens

**Real-estate references (brief §2.2)**

10. https://www.sothebysrealty.com/eng
11. https://www.christiesrealestate.com/
12. https://www.theagencyre.com/
13. https://www.compass.com/
14. https://www.zillow.com/
15. https://zillow.zendesk.com/hc/en-us/articles/227953268-How-do-I-search-for-properties
16. https://www.knightfrank.com/
17. https://www.elliman.com/

**Secondary sources (found by web search; not in the brief)**

- S1. https://baymard.com/blog/accommodations-split-view, Baymard Institute on map/list split view (hotel and rental search, not real estate).
- S2. https://zillowgroup.com/news/how-to-search-zillow. Returned **HTTP 302** to `zillow.com/learn/zillow-advanced-search/`. The redirect was not followed because zillow.com is bot-walled (#14). Not read.
- S3. Web-search result snippets for Sotheby's International Realty, Christie's International Real Estate, the Zillow help article, MeasuringU's 2022 real-estate benchmark and a UserTesting × Zillow case study. **Snippets only, not opened.** Used only where labelled "secondary".

## 3. Actual accessibility status

| # | URL | Access | Notes |
|---|-----|--------|-------|
| 1 | 21st.dev | ✅ fetched OK | Homepage; category names |
| 2 | launches.uicomet.com/products/uilora-bc1Uu | ✅ fetched OK | Directory listing page |
| 3 | uilora.com/get-started/web/templates | ✅ fetched OK | 12 of 30 templates visible; the rest sit behind "Show more" |
| 4 | forgegui.com/create | ✅ fetched OK | Game-asset generator |
| 5 | uiverse.io | ❌ HTTP 403 | Not accessible, no observations |
| 6 | sceneai.art | ✅ fetched OK | Prompt titles only |
| 7 | kexsio.com/websites | ✅ fetched OK | Category list and item titles |
| 8 | designspells.com | ✅ fetched OK | Example titles only |
| 9 | nicelydone.club/library/screens | 🔒 sign-in wall | Not accessible, no observations |
| 10 | sothebysrealty.com/eng | ❌ bot challenge | WebFetch returned an empty body. Plain `curl`: **HTTP 202, 0 bytes**, response header `x-amzn-waf-action: challenge` (AWS WAF via CloudFront). No observations; secondary snippets only (§5.1) |
| 11 | christiesrealestate.com | ⚠️ JS-only shell | WebFetch returned only the `<title>`. Plain `curl`: HTTP 200, about 82 KB, but the body holds only the title and script tags (tag manager and app bundles). No visible content, no alt text. Secondary snippets only (§5.2) |
| 12 | theagencyre.com | ⚠️ partial → ✅ via curl | WebFetch returned only the title and one sign-in link. Plain `curl` returned HTTP 200, about 95 KB of **server-rendered homepage HTML** with full text, alt text and form labels. One section ("Featured New Developments") was an unrendered client template with `{{Item.Name}}` placeholders, so no development data was observed |
| 13 | compass.com | ✅ fetched OK | Homepage text and link targets |
| 14 | zillow.com | ❌ HTTP 403 bot wall | WebFetch 403. Plain `curl`: HTTP 403, page titled "Access to this page has been denied" (PerimeterX captcha). No observations |
| 15 | zillow.zendesk.com/…/227953268-How-do-I-search-for-properties | ❌ HTTP 403 bot challenge | WebFetch 403. Plain `curl`: HTTP 403, Cloudflare "Just a moment…" challenge page. Article not read; secondary snippet only (§6.2) |
| 16 | knightfrank.com | ✅ fetched OK | Homepage text, menus and form labels |
| 17 | elliman.com | ✅ fetched OK | Homepage text and footer. No images or alt text in the captured content |
| S1 | baymard.com/blog/accommodations-split-view | ✅ fetched OK | Full article |
| S2 | zillowgroup.com/news/how-to-search-zillow | ↪️ 302 to zillow.com | Not followed (zillow.com bot-walled) |

**Summary:** 11 of the 17 brief URLs were readable, counting The Agency through `curl`. Five were blocked or behind a wall: Uiverse, Nicelydone, Sotheby's, Zillow and the Zillow help article. One was a JS-only shell: Christie's.

## 4. Observations from DevEngine references

These are abstract patterns only. No copy, layout, imagery or code is carried into VESTORA.

| # | Reference | Relevant observation for VESTORA |
|---|-----------|----------------------------------|
| 1 | 21st.dev | Names heroes, pricing sections, testimonials, buttons, **inputs** and **dialogs** as "marketing blocks and UI primitives". Search, filter, card, map, navigation and property components are **not** named on the homepage; "filter" appears only as a verb. Confirms inputs and dialogs as building blocks for the search bar and detail dialog. VESTORA builds its own |
| 2 | Uilora on UIComet | A directory product page. It presents Uilora as a "premium" React / React Native library (700+ components, animated interactions, MCP support), with a logo, category tag, one description paragraph and one CTA. **Lesson:** a single clear claim plus one action reads as confident, which suits VESTORA's discreet tone. Nothing property-specific |
| 3 | Uilora templates | Visible names lean expressive ("Brutalism", "Chrome Liquid", "Disordered Grid", "Energy Beam", "Kinetic", "Goo"). "Dimensions" refers to depth effects, not architecture. **No real-estate, architecture or interior template** in the visible 12 of 30. VESTORA fills a gap with a calm, information-led direction rather than an expressive effect |
| 4 | ForgeGUI | AI game-asset generator (GUI sets, icons, GLB export). Architecture and spatial visuals are not mentioned. **Not relevant** beyond confirming that VESTORA's spatial cues should come from 2D schematics, not 3D assets |
| 5 | Uiverse | HTTP 403. Not accessible, no observations |
| 6 | SceneAI | Prompt titles are hero and gallery effects ("Curved Image Gallery", "3D Image Ring", "Stories in Light"). **No architecture, exterior or interior theme is named.** "Realest Landing Page" and "Falcon House Hero Section" may relate to property, but the titles alone do not say so. The titles "Velora" and "Nexora" match earlier DevEngine names; VESTORA uses no SceneAI title |
| 7 | Kexsio websites | Categories include **Architecture**, whose only item is "Modular Homes", and an "Interior Design Studio" item (category not shown). **No Real Estate category.** Not opened. This confirms a property-portfolio design adds range, not any layout |
| 8 | Design Spells | "Bookmark sheet transitions" (in X) is the one title related to saving. Titles about browsing transitions and a carousel exist, but none about maps, scroll-driven galleries or property. Supports a tactile **save-to-favourites** response and a sheet-style saved list; no animation details were observed |
| 9 | Nicelydone | Sign-in wall. Not accessible, no observations |

## 5. Observations from luxury property brands

### 5.1 Sotheby's International Realty — blocked (AWS WAF challenge)

No first-hand observations.

**Secondary, from search snippets only, not verified on the live site:**

- A Canadian affiliate site describes property search alongside an advisor and team directory, and names a property ID and an MLS number as identifiers.
- Third-party reviews disagree about how many search filters there are.
- An old (2005) article describes lifestyle-category search (for example oceanfront, golf). This is likely out of date.

None of this shapes VESTORA beyond the general idea that **advisor directories and property IDs** sit beside search.

### 5.2 Christie's International Real Estate — JS-only shell

The only observation is the page title: international homes for sale and apartment rentals.

**Secondary, from snippets:** the network describes its site as a place to browse, enquire and connect with specialists. It also promotes printed and online curated collections ("booklets", a magazine).

**Usable abstraction:** a **curated collection** framing (a small, edited set) rather than an exhaustive inventory.

### 5.3 The Agency — read via plain curl

- **Structure (in order):**
  1. header with Buy, Sell, Rent, Agents, Regions, Services, Careers and a sign-in
  2. full-bleed hero with a large serif headline (inline style names a Didone-style serif), Buy / Sell / Rent toggle and one search field
  3. "Global Regions": 12 city tiles with photos
  4. "Featured Listings": 10 cards
  5. brand extensions (art advisory, magazine, a TV-series promo)
  6. "Featured New Developments" (unrendered template)
  7. press items
  8. journal
  9. a "Let's connect" contact form
  10. newsletter
  11. legal footer
- **Search:** one field with Buy / Sell / Rent, accepting a location, address, **listing ID** or agent, and an "Explore Listings" CTA. No filters on the homepage.
- **Listing cards (text):** property name or street address, locality and price. **No beds, baths or area** on homepage cards. Price is the only number.
- **Enquiry:**
  - **Fields:** first and last name, email, optional phone, optional **"best time to call"** (any time / morning / afternoon / evening), optional agent, region or city, and message.
  - **Takeaway:** a time-of-day preference is a low-effort way to ask for availability.
- **Trust and legal:** equal-housing and state notices. A disclaimer says area and lot details are **not verified** and buyers should investigate independently.
  - **Abstraction:** label all specs "approx." and state their status plainly.
- **Alt text:** templated and generic ("Photo of <city>", "View More About <address>"). Nothing describes the architecture.

### 5.4 Knight Frank — fetched OK

- **Header:** utility links (newsroom, careers, about, sign in), a **"Book a consultation"** button and a global market selector (52 markets, 25 languages).
- **IA:**
  - **"Find a property" mega-menu:** Residential (worldwide sale, luxury homes, **new developments**, buying guides) and Commercial, plus featured locations.
  - **Other top-level menus:** "Global solutions" (by expertise, sector and region), **"Research"** and "Contact".
- **Research as a primary pillar:** flagship named reports and regional research pages. The hero promotes a report, not a property.
- **Credibility:** headline company figures (years, offices, experts). VESTORA will **not** invent such figures (§16).
- **Search:** no location search widget on the homepage. Residential links lead to for-sale listings.
- **Enquiry form:** optional title, first and last name, email, phone and a free-text enquiry, with a privacy notice.
- **Abstraction:**
  - Advisory credibility comes from **research and process**, not listing volume.
  - A consultation CTA sits in the header beside discovery.

### 5.5 Douglas Elliman — fetched OK

- **Header:** Buy, Rent, Sell, Agents, plus New Development and a lifestyle editorial hub. Buy and Rent links default to one city.
- **Hero:** a question-style headline asking where you want to go, a one-line positioning claim, and two CTAs (start your search, view exclusives). No search field or listings in the captured text.
- **Regional navigation:** a footer "Our Markets" list of states, regions and two European markets.
- **Editorial:** a curated "latest in luxury property and lifestyle" band (no items captured).
- **Footer:** "Resources" (market and research reports, buying and selling guides) and "Brand Portfolio" (new development, commercial, relocation and other services).
  - **Legal:** equal-housing notice, licensing list and a fraud warning.
  - **Freshness:** a **"listing data refreshed <date>"** stamp.
- **Abstraction:**
  - A data-freshness line suits a demo: VESTORA can show "Illustrative data · last edited <build date>".
  - New development gets its own top-level entry.

### 5.6 Cross-brand summary (accessible sources)

| Dimension | Pattern observed |
|-----------|------------------|
| First viewport | Search or "start your search" (The Agency, Elliman); a research report (Knight Frank) |
| Category toggle | Buy / Sell / Rent as the first choice (The Agency); Buy / Rent / Sell in nav (Elliman, Compass) |
| Search input | Location **and** listing ID / agent (The Agency, Compass) |
| Homepage listings | Few and sparse: name, locality, price only (The Agency); none (Compass, Elliman) |
| New developments | A top-level nav item everywhere it was readable |
| Advisor journey | "Agents" nav item, consultation CTA (Knight Frank), contact form with time preference (The Agency) |
| Editorial | Magazines, journals, research reports, market reports |
| Trust | Legal and equal-housing notices, data-accuracy disclaimers, data-freshness stamps |
| Alt text | Generic or absent. VESTORA should close this gap |

## 6. Observations from property discovery platforms

### 6.1 Compass — fetched OK

- **Nav:** Buy, Rent and Sell as the three primary links. Secondary groups: exclusives, new development, agents.
- **Search field:** Buy and Rent tabs beside one field. The placeholder **lists the accepted inputs**: city, neighbourhood, address, school, ZIP, agent, MLS number. Sell is a link, not a search mode.
  - **Abstraction:** the placeholder teaches the search scope without extra UI.
- **Discovery:**
  - exclusive and early-access listing tiers (coming soon, private exclusives)
  - neighbourhood guide cards for six regions
  - expandable "Show Cities" and "Show Markets" link lists
- **No individual listings, prices or photos on the homepage.**
- **CTAs:** start your search, a mortgage pre-approval check through a partner, a seller-services programme, find an agent.
- **Footer:** tools (market outlook, mortgage calculator), an app, legal and licensing notices, and an MLS data disclaimer.

### 6.2 Zillow and its help article — blocked

- **zillow.com:** HTTP 403 (PerimeterX). No observations.
- **Help article:** HTTP 403 (Cloudflare challenge). No observations.
- **Secondary, from a search-result summary of the help article (not read first-hand):** a search area can be set two ways. One is entering a location and refining with filters; the other is a **Draw** tool that outlines an area on the map, which then limits the listings shown. A third-party review snippet mentions feature filters such as waterfront, single-storey and parking.
- **Secondary (S3 snippets):**
  - a UserTesting case study reports that adding a map raised agent contacts (up to about 8% lift)
  - MeasuringU's 2022 benchmark notes user wishes for faster amenity filtering on real-estate sites

  These are snippets, not verified.

### 6.3 Baymard — split view research (secondary, fetched OK)

The study covers hotel and rental search, not property sales, but it is the most rigorous map/list evidence available here.

- When results default to a list without a map, many users never find or use the map. Baymard reports that 65% did not use it.
- **Split view** (list and interactive map side by side) is recommended. In one tested split view, 95% of users engaged the map.
- **Map narrowing must persist in the list.** In a separate-view design, 75% of users who zoomed the map and returned to the list saw excluded results reappear.
- Overlay maps that hide sorting caused confusion.
- **Horizontal filter and sort bars performed better than vertical filter sidebars**, which squeezed listing details.
- Mobile is not covered.

### 6.4 Luxury portfolio vs high-volume platform

| Need | High-volume platform (Zillow, Compass) | Luxury portfolio (VESTORA) |
|------|----------------------------------------|----------------------------|
| Inventory | Thousands of listings, live MLS data | About 12 curated concept properties |
| Entry | Location-first, many accepted input types | Category + district + type + budget, plus reference-number search |
| Filters | Dozens, map drawing, keyword | Four primary filters visible; beds, baths, area and features in "More" |
| Map | Real tiles, clustering, draw tool | One illustrative SVG schematic of fictional districts; select a district instead of drawing |
| Saving | Account-based, alerts, saved searches | Local favourites (IDs in localStorage), no account, no alerts |
| Detail | Exhaustive data, history, estimates | Edited key facts, gallery, floor plan, features, viewing request |
| Tone | Utility, density | Editorial calm, generous space, but **every property reachable in two interactions** |

## 7. Luxury photography direction

- **Observed:** no reference image could be seen. Alt text was generic (The Agency) or absent (Elliman). So no photographic style is attributed to any reference.
- **VESTORA direction:**
  - **Subject:**
    - contemporary residential architecture: facades, terraces, courtyards
    - interiors: living rooms, kitchens, bedrooms, bathrooms
    - material details: stone, oak, plaster, linen, bronze hardware
    - landscape thresholds
    - also apartment buildings and low-rise developments, not only detached villas
  - **Light:** soft natural daylight (overcast, morning or late afternoon). No heavy HDR, no twilight "glow" composites, no oversaturated skies.
  - **Geometry:** corrected verticals and level horizons. Moderate focal lengths, avoiding extreme wide-angle distortion that misrepresents space, which matters for credibility.
  - **Grade:** neutral-warm, slightly desaturated so photos sit calmly on ivory and limestone. No colour washes or sage or bronze tints.
  - **People:** none, or incidental and non-identifiable. Photos show spaces, not lifestyles or demographics (see fair-housing note, §16).
  - **Exclusions:**
    - recognisable landmarks or skylines
    - visible house numbers, street signs or agency boards
    - logos or branded products
    - famous buildings or architect-attributable homes
  - **Crops:**
    - 3:2 for the hero and detail gallery lead
    - 4:3 for property cards
    - 4:5 for interior details
    - 16:9 for the development band
  - **Alt text:** describes the architecture and space, for example: "Double-height living room with limestone floor and a full-height window onto a walled garden." Never just "photo of property".
  - **Delivery:** self-hosted AVIF/WebP at responsive widths with explicit dimensions. Only the hero image is preloaded; gallery images load on demand.

## 8. Property filter UX

| Question (brief §2.3) | Finding | VESTORA decision |
|---|---|---|
| Location search | The Agency and Compass take location, address or ID in one field. Compass's placeholder lists the accepted inputs | One field accepting a **district name or reference number** (`VS-014`). Suggestions show matching districts and properties. Placeholder: "District or reference, e.g. VS-014" |
| Sale vs rent | Buy / Rent (/ Sell) toggle comes first everywhere it was readable; Sell is often a link to a seller page | A two-option segmented control (**Buy · Rent**) in the search bar. **Sell** is a nav item and the seller-enquiry section, not a search mode |
| Property type | Snippets mention home type as a core filter | Single-select chips: Residence, Apartment, Penthouse, Townhouse, Villa, Development residence. Counts are shown and update with the other filters |
| Budget | Snippets mention price as a core filter | Min/max selects with sensible stepped values, switched by category (sale price vs monthly rent). Shown as "Sample asking price" |
| Bedrooms / bathrooms | Core filter (snippets) | "Any · 1+ · 2+ · 3+ · 4+ · 5+" segmented controls in "More filters" |
| Living area | Agency disclaimer: area is not verified | Min-area select in m², with a global **m² / sq ft** unit toggle. All areas labelled "approx." |
| Features | Snippet: waterfront, single-storey, parking. MeasuringU: users want faster amenity filtering | A short multi-select of about 8 features (terrace, garden, parking, lift, pool, study, concierge, waterside). Multi-select uses AND logic, stated in the UI |
| Visibility of state | Baymard: horizontal filter bars outperform sidebars. Badi case study (snippet): users missed active filters | A **horizontal filter bar** above the results; active filters shown as removable chips; a live result count ("7 residences"); "Clear all" |
| Sorting | Snippets mention sorting | Sort: Featured (default), Price low–high, Price high–low, Largest area, Newest |
| Empty results | — | An empty state that names the most restrictive filter and offers a one-tap reset of it |
| Progressive disclosure | Luxury must not feel overwhelming (brief) | **Four primary controls visible** (Buy/Rent, district/reference, type, budget). Everything else sits in a "More filters" sheet that shows a live count on its apply button |

Filter state is held in one reducer and mirrored to the URL query (`?cat=buy&d=northbank&type=apartment`) so it can be shared and restored. Favourites are not stored in the URL.

## 9. Map/list patterns

- **Evidence:** Baymard (secondary) says to show a split view, keep map narrowing in the list, and avoid overlay maps that hide sorting. The Zillow help article (secondary snippet) describes map drawing to set an area.
- **VESTORA map:** an **original illustrative SVG schematic** of a fictional city. It has no map API, tiles, geocoding or third-party script.
  - **Contents:** six fictional district shapes, a river or shoreline band, two or three main avenues as hairline strokes, a north arrow and a "Not to scale · illustrative" note.
  - **Pins:** pins are `<button>` elements labelled with the reference number and short title, positioned from local coordinates in the data file.
- **Synchronisation:**
  - **List → map:** hovering or focusing a card highlights its pin.
  - **Map → list:** activating a pin scrolls to and highlights its card, and opens a small preview with title, sample asking price, beds, baths, area and "View".
  - **District selection:** selecting a district on the map applies the same district filter as the search bar. This replaces drawing and is shown as a removable chip.
  - **Filter consistency:** pins of filtered-out properties are removed, not dimmed, so map and list always agree.
- **Layout:**
  - **≥ 1024px:** split view, with the list on the left (2-column cards) and the sticky map on the right at about 40% width.
  - **< 1024px:** a List / Map toggle that **preserves all filter and district state**. Sort stays visible in both modes.
- **Accessibility:** the list is the primary, complete view. The map has a text alternative (a district list with counts). Pins are keyboard reachable in list order. The selected pin is not shown by colour alone: it is enlarged and given an outline.

## 10. Property detail architecture

**Observed:** no detail page was opened, and homepage cards showed only name, locality and price (The Agency). The structure below therefore comes from the brief's needs, not from any reference layout.

**VESTORA property detail** opens as a full-height dialog on mobile and a wide side panel on desktop, deep-linkable as `#property/VS-014`. Sections, in order:

1. **Header strip:**
   - reference number (`VS-014`), concept label ("Concept property · illustrative")
   - title, district
   - **Sample Asking Price** (or "Sample monthly rent") in tabular numerals
   - save (heart) and share-link (copy URL) buttons
2. **Gallery:**
   - lead image plus 4–6 images
   - thumbnail strip, image counter ("3 / 6")
   - arrow-key navigation and swipe, with no autoplay
   - every image captioned with descriptive alt text
3. **Key facts row:** beds · baths · interior area · outdoor area · type · status (for example "Available · illustrative", "Under offer · illustrative", "Off-plan · completion 2028"), each with a small line icon and text label.
4. **Summary:** two or three sentences on the architecture and light. No superlatives.
5. **Floor plan:**
   - an original SVG schematic (one of 4–5 generic plan templates matched to the property type)
   - room labels and approximate room areas
   - level switcher for multi-storey homes
   - "Illustrative floor plan · not to scale"
6. **Specification table:** hairline-ruled rows (year or completion, levels, parking, outdoor space, heating, glazing, energy note marked illustrative, service charge marked illustrative). All in tabular numerals with "approx." where relevant.
7. **Features:** a two-column list of included features.
8. **Location:**
   - a mini schematic map with the district highlighted
   - three or four nearby amenity categories with approximate walking minutes (illustrative)
   - no real addresses
9. **Viewing request:** an inline preview form (§13), prefilled with the reference number.
10. **Advisor card:** a fictional advisor with initials avatar (no stock portrait), role and response-time note, all illustrative.
11. **Next / previous property** within the current filtered results.

## 11. Comparison interface inspiration

- **Observed:** no comparison feature was visible on any accessible reference homepage. The DevEngine references named none. **No comparison pattern is attributed to any reference.** Within this repo, PULSEFORM's plan comparison table is the nearest prior art; VESTORA reuses only the general idea, in new code.
- **VESTORA comparison:**
  - **Adding:** "Compare" toggles on cards and in the detail header. Up to **3 properties**; a fourth attempt explains the limit.
  - **Compare tray:** a slim bar pinned to the bottom of the viewport showing thumbnails with reference numbers, "Compare (2)" and "Clear". It never covers the mobile bottom bar; the two merge into one surface.
  - **Compare dialog:** a table with properties as columns.
    - **Rows:** image, sample asking price, price per m² (computed, illustrative), type, beds, baths, interior area, outdoor area, status or completion, parking, key features (✓ / — with text equivalents).
    - **Highlight differences:** a toggle that dims identical rows.
    - **Mobile:** horizontal scroll with a sticky first (label) column and scroll-snap per property.
  - **State:** the comparison set is session state only. Favourites persist; comparisons do not.

## 12. New development presentation

- **Observed:**
  - New development is a top-level navigation item at Compass, Elliman, The Agency (the section was an unrendered template) and Knight Frank (inside the residential mega-menu).
  - Knight Frank also lists residential development as a service sector.
  - No development page content was observed.
- **VESTORA development feature:** one fictional development, for example "The Linden Terraces · VS-D01", presented as its own section.
  - **Concept statement:** the architecture idea in two sentences, with an architectural line drawing (original SVG elevation) rather than a render claim.
  - **Phase timeline:** for example design → groundbreaking → structure → completion. Dates are illustrative and the current phase is marked.
  - **Residence types table:** type (1–4 bed, penthouse), interior area range, "from" sample asking price, and illustrative availability ("4 of 12 remaining · illustrative"). Each row filters the main collection to that development's residences.
  - **Typical floor plate:** an original SVG plan of one level with units outlined and selectable. Selecting a unit shows its type and area.
  - **Specification and amenities:** materials palette (stone, oak, bronze) as swatches with labels, shared spaces and sustainability intentions. Wording is aspirational and marked illustrative, with no certification claims.
  - **Register interest:** a preview form (name, email, residence type of interest, timeframe) with "Preview only — nothing was sent".
  - **Honesty:** every element is labelled "Concept development · illustrative". No real developer, architect, site or planning status is implied.

## 13. Viewing inquiry patterns

- **Observed:**
  - The Agency's contact form asks for name, email, optional phone, optional **best time to call** (by part of day), optional agent, region or city, and message.
  - Knight Frank's form asks for optional title, name, email, phone and a free-text enquiry, and puts **"Book a consultation"** in the header.
  - Compass and Elliman route the seller journey through a dedicated "Sell" entry.
- **VESTORA viewing request (preview only):**
  1. **Property:** prefilled reference and title when opened from a card or detail view. Otherwise a select.
  2. **Viewing type:** In person · Video walkthrough (radio).
  3. **Preferred days:** up to three day chips generated relative to today (next 10 days, Sundays excluded as an illustrative rule).
  4. **Time of day:** Morning · Afternoon · Early evening.
  5. **Contact:** name, email, optional phone, optional message. The preferred contact method is chosen from email or phone.
  6. **Validation:**
     - inline errors on blur and on submit
     - an error summary that receives focus
     - `autocomplete` attributes set
     - no CAPTCHA
  7. **Review & result:**
     - a live summary panel
     - on "Preview request" the panel becomes **"Preview only — no request was sent. VESTORA is a fictional brand."**
     - a "Copy summary" button
     - no network request, mailto or storage of personal data
- **Seller enquiry (preview only):**
  - **Fields:** property type, district (free text), beds, approximate area, timeframe (0–3 / 3–6 / 6+ months), reason (optional), contact details.
  - **Result:** the same honest preview, with no valuation figure produced. VESTORA does not estimate value.
- **Advisor consultation CTA:** "Arrange a viewing" in the header opens the viewing request without a property preselected.

## 14. Mobile responsiveness

- **Header (< 1024px):** wordmark, saved-count button and menu button. A full-height menu sheet with a 44×44px close control, focus trap and body scroll lock.
- **Hero search on mobile:**
  - the Buy / Rent segment and the district/reference field stay visible
  - type and budget collapse into a "Refine" button that opens the filter sheet
  - the apply button reads "Show 7 residences" and updates live
- **Sticky search summary:** once the hero search scrolls away, a compact chip bar ("Buy · Northbank · 3 filters") stays at the top of the collection section and reopens the sheet.
- **Bottom action bar (≤ 768px):**
  - **Buttons:** **Search**, **Saved (n)**, **Arrange viewing**.
  - **Safe area:** padding uses `max(0.75rem, env(safe-area-inset-bottom))`, with `viewport-fit=cover`.
  - **Visibility:** hidden while a dialog, sheet or menu is open. When the compare tray is active, it merges into the bar.
- **Cards:** single column, with a 4:3 image, then price (tabular), title, district, and a beds · baths · area line. Save and compare controls are at least 44px.
- **Map:** List / Map toggle with state preserved (§9). The map fits the viewport width and can be panned by scrolling its container. No pinch-zoom map library.
- **Detail dialog:**
  - full-screen on mobile, with a swipeable gallery
  - the viewing form's submit button stays reachable above the on-screen keyboard
  - key facts wrap two per row
- **Comparison:** horizontal scroll table with a sticky label column (§11).
- **Targets:** at least 24×24px everywhere (WCAG 2.5.8); 44px for primary controls, chips and segmented options.
- **Viewport sweep:**
  - **Widths:** 320–430, 768, 1024, 1440 and 1600–2560 (content capped at about 1440px, backgrounds full-bleed).
  - **Landscape:** test short landscape at 844×390, where the bottom bar must not cover the dialog's submit button.
- **Performance:** no map library, no third-party scripts, lazy-loaded below-fold images and a single preloaded hero image.

## 15. Original VESTORA creative direction

**Concept: "the measured plan".** VESTORA reads like a well-kept property register that has been typeset with care. It uses calm limestone and ivory grounds, forest-slate structure and hairline rules that organise information the way a specification sheet does. Every property is an entry with a reference number, a set of measured facts and a plan. Luxury comes from restraint, precision and space, not from gold, gloss or spectacle.

### 15.1 Palette

| Token | Hex | Use |
|-------|-----|-----|
| Ivory | `#F8F7F2` | Default page ground |
| Limestone | `#F2F0E9` | Alternate bands, card fills, filter bar |
| Stone | `#D7D4CC` | Image placeholders, map land fill, dividers on limestone |
| Border | `#DADBD3` | Hairline rules and card borders (decorative only) |
| Deep Charcoal | `#222522` | Primary text, footer ground |
| Forest Slate | `#344139` | Primary buttons, dark bands (development, footer), active chips, selected pin |
| Muted Sage | `#A6B0A1` | Map water and park fills, glyph strokes on dark, small accents on dark |
| Warm Bronze | `#9C8667` | Sparing graphic accent: rule terminals, reference-number dot, favourite fill |
| Muted ink (derived) | `#62655E` | Secondary and meta text on light grounds |
| Bronze ink (derived) | `#7A6748` | Bronze-coloured text on light (kickers, "Sample Asking Price" label) |

**Measured contrast (WCAG 2.x relative luminance):**

- **Charcoal:** 14.4:1 on ivory and 13.6:1 on limestone.
- **Forest Slate:** 10.0:1 on ivory. Ivory on Forest Slate is also 10.0:1.
- **Brief secondary `#777972`:** **4.11:1 on ivory** (4.41:1 only on pure white) and 3.87:1 on limestone, so it **fails AA for body text**. It is replaced by **`#62655E`**: 5.53:1 on ivory, 5.20:1 on limestone.
- **Bronze `#9C8667`:** 3.25:1 on ivory, so it is graphic only, or large text at 24px and above. **Bronze ink `#7A6748`** is 5.07:1 on ivory and 4.77:1 on limestone, so it is text-safe.
- **Sage `#A6B0A1`:** 2.09:1 on ivory, so it is never used for text on light. On Forest Slate it is 4.77:1, enough for small text on dark.
- **Border `#DADBD3`:** 1.30:1 on ivory, so it is decorative only. Input borders and other meaningful UI boundaries use a stroke of at least 3:1 (WCAG 1.4.11), for example muted ink.
- **Focus ring:** 2px Forest Slate with a 2px ivory offset on light grounds; ivory on dark.

**Rules:** no gradients, glows or glass. Bronze covers at most about 2% of any viewport. Sage never carries text on light. Photos are never tinted.

### 15.2 Typography

- **Display:** Instrument Serif (SIL OFL 1.1).
  - **Weight:** it ships in a single weight (400) plus italic, so hierarchy comes from size and space, not weight.
  - **Usage:** used **upright** for headlines, property titles and large prices in hero contexts. Italic is used at most once per headline.
  - **Size:** large optical sizes only (28px and above). It is never used for UI text.
- **UI / body:** Manrope Variable (SIL OFL 1.1) for navigation, filters, cards, forms, tables and body text.
- **Numerals:** `font-variant-numeric: tabular-nums lining-nums` for prices, areas, beds and baths, reference numbers and dates. Feature support in both faces must be verified at implementation; fall back to Manrope for any column of figures.
- **Reference numbers:** Manrope, small caps or uppercase with +0.08em tracking (`VS-014`).
- **Delivery:** self-hosted via Fontsource (`@fontsource/instrument-serif`, `@fontsource-variable/manrope`), latin subset, display font preloaded.

### 15.3 Motifs

- **Reference numbers:** every property, development and residence type carries an ID (`VS-001`–`VS-012`, `VS-D01`), and the search field accepts them. A small bronze dot precedes the ID.
- **Hairline architectural rules:** 1px Border rules structure the spec tables, card footers and section heads.
  - **Terminals:** a short bronze terminal at the left end of section rules.
  - **No animation:** rules are static and are never "drawn" by animation.
- **Floor-plan glyphs:** 16–20px line glyphs that abstract room counts and layout (for example a 2×2 cell grid for a two-bed). They appear on cards beside the beds count and as type icons in filters. All are original SVG.
- **Schematic map:** an original SVG of fictional districts (§9), drawn in Stone, Sage and hairline Charcoal strokes. It also appears small in the detail location block and the footer.
- **Measured labels:** area values always show their unit and the "approx." marker. Prices always carry the "Sample Asking Price" label.

### 15.4 Motion

CSS-first and restrained. No animation library is needed.

- **Hero:** headline and search bar fade up by 8px in sequence (≤ 500ms total).
- **Cards:** on hover or focus, the image scales to 1.03 inside its frame, the border darkens and a "View" affordance appears. No tilt, parallax or shadow bloom.
- **Filters:** results cross-fade when the set changes (≤ 200ms), and the result count updates without counting animation.
- **Favourites:** the heart fills with a brief scale pulse (one cycle), and the saved count in the header ticks once. (This is the spirit of the "bookmark sheet" idea from Design Spells, rebuilt originally.)
- **Map:** the active pin grows and gains a ring. Selecting a district eases its fill to Sage at 40%.
- **Gallery:** cross-fade between images. Dialogs slide up on mobile and in from the right on desktop.
- **Reduced motion:** under `prefers-reduced-motion` all motion is removed and content renders visible. Reveal classes apply only when JS has loaded.

### 15.5 Proposed structure

1. Announcement line: "Fictional concept · all properties and prices illustrative".
2. Header (sticky): Residences, Developments, Map, Sell, Journal; Saved (n); "Arrange a viewing".
3. Hero: "Spaces That Shape Tomorrow.", one-line positioning, Buy / Rent search bar (district or reference, type, budget) and a single architectural photograph.
4. Introduction: what VESTORA does (buy, rent, sell, development advisory) in a quiet three-column register. No statistics.
5. **The collection:** horizontal filter bar, chips, sort, count, cards, split map (§8–9), compare tray.
6. **Property detail** dialog (§10), deep-linkable.
7. **Saved properties:** a sheet listing favourites with remove, compare and "Arrange viewing" actions; an empty state when nothing is saved.
8. **Comparison** dialog (§11).
9. **New development** feature (§12) on a Forest Slate band.
10. **Districts:** six fictional districts as editorial tiles. Each has a schematic inset, a character line and a property count, and filters the collection.
11. **Selling with VESTORA:** a four-step process and the seller enquiry preview (§13).
12. **Approach:** principles (measured information, discreet advice, considered architecture) as numbered statements. No testimonials.
13. **Journal / market notes:** three illustrative editorial previews, labelled as such and not linked to real data.
14. **FAQ:** viewings, renting vs buying, what "illustrative" means, saved properties and privacy, accessibility.
15. **Viewing request** (§13), also reachable from any property.
16. Footer: fictional-concept disclosure, "Illustrative data · last edited <build date>", placeholder contact details, DevEngine licence notice.

**Data:** typed local files in `src/data/`:

- **`properties.ts`:** about 12 properties with id, title, district, category, type, sample price, beds, baths, areas, features, status, map coordinates, floor-plan template, images and alt text.
- **`districts.ts`**
- **`development.ts`**
- **`site.ts`:** settings, where `inquiryEmail` stays empty.

**Favourites:**

- **Storage:** stored under one localStorage key (for example `vestora:favourites`) as a **JSON array of property IDs only**.
- **Loading:** IDs are validated against the data on load, so unknown IDs are dropped.
- **Unavailable storage:** if storage is unavailable, favourites fall back to in-memory state with a quiet note.
- **No personal data is ever stored.**

### 15.6 How VESTORA differs from FORMA Atelier (#001)

FORMA is the closest prior design: architecture, ivory grounds, Manrope and hairline rules. The differences must be visible, not nominal.

| Dimension | FORMA Atelier | VESTORA |
|-----------|---------------|---------|
| Subject | An architecture studio's **portfolio** (4 projects, case study, process) | A property **register and search tool** (about 12 properties, filters, map, save, compare, viewing) |
| Concept | "The drawing set": sheet numbers, figure captions, datum lines | "The measured plan": inventory reference numbers, spec tables, schematic map |
| Display type | Cormorant Garamond (high-contrast Garamond, multiple weights) | Instrument Serif (condensed single-weight serif, upright) |
| Palette | Ivory/cream paper with charcoal bands | Ivory/limestone with **Forest Slate** structure and Sage/Bronze accents |
| Rules | Datum lines that are **animated** (drawn) as motion | Static hairlines that **structure data** (table rows, card footers); never drawn |
| Motion | Aperture reveals, a window widening to full bleed, scroll-driven effects | Minimal fades and state feedback; no scroll-driven or reveal-to-full-bleed effects |
| Primary action | Consultation (mailto form) | Find, save and compare a property; request a viewing (preview) |
| Imagery role | Images lead the narrative | Images support the data; the plan and the facts carry equal weight |

### 15.7 How VESTORA differs from AEROLUX (#005)

AEROLUX shares the "luxury catalogue with filters and inquiry" shape, so the differences are about tone, structure and visual system.

| Dimension | AEROLUX | VESTORA |
|-----------|---------|---------|
| Category | Luxury travel and stays (temporary experience) | Property to buy or rent (long-term decision) |
| Concept | "The horizon line": half-sun wordmark, gold-rule markers, topographic contours | "The measured plan": reference IDs, floor-plan glyphs, schematic district map |
| Palette | Ivory / sand with **ocean and teal** bands, gold and terracotta accents | Ivory / limestone with **Forest Slate**, Sage and Bronze. No blue, teal, terracotta or gold |
| Type | Fraunces (soft, variable optical serif) + Geist | Instrument Serif (upright, single weight) + Manrope |
| Photography | Cinematic, full-bleed destinations alternating with editorial bands | Measured architectural frames in fixed ratios; only the hero is full-bleed |
| Discovery | Destinations 01–06 with real places, preference concierge | Fictional districts on an SVG schematic map with synced list; no "matching" or concierge |
| Detail | Stay panel with rates and gallery | Property dialog with floor plan, spec table, location schematic and viewing request |
| Inquiry | Dates, guests and rooms steppers; capacity rules | Viewing type, preferred days, time of day; a separate seller enquiry |
| Extras | Journal, travel notes, newsletter | Favourites (localStorage IDs), comparison of up to 3, new-development feature |

**Also distinct from:**

- **MONOGRAPH (#004)**, which uses Instrument Serif only as italic asides inside grotesk headlines.
- **SAVORÉ** and **PULSEFORM**, which also use Manrope but pair it with Cormorant and Barlow Condensed in burgundy and charcoal/lime systems.

### 15.8 How VESTORA differs from the references

| Reference | Their pattern | VESTORA |
|-----------|---------------|---------|
| The Agency | Full-bleed photo hero, Didone headline, city tiles, sparse price-only cards, brand-extension promos | Calmer split hero, Instrument Serif, fictional districts, cards with full measured facts, no brand extensions or media tie-ins |
| Compass | Utility search with many accepted inputs, listing tiers, partner mortgage CTA | Focused district/reference search, no listing tiers, no finance products |
| Knight Frank | Research-led global consultancy, headline company figures, residential and commercial | Residential only, no invented figures, illustrative market notes clearly labelled |
| Douglas Elliman | Question headline, lifestyle hub, market lists, brand portfolio | Statement tagline, single fictional city, focused service list |
| Sotheby's / Christie's / Zillow | Not observed (blocked or shell) | Nothing derived from them |
| DevEngine library | Generic primitives (inputs, dialogs), expressive templates | Original components; only generic ideas (dialogs, sheets) rebuilt from scratch |

No layouts, copy, imagery, logos, listing data, property names or code from any reference are reproduced.

## 16. Asset and licensing strategy

- **Nothing copied:** no proprietary designs, code, copy, listing data, property names, photographs, logos or marks were taken from any reference. Observations above are abstracted patterns only.
- **Inaccessible sources:** Uiverse, Nicelydone, Sotheby's, Zillow and the Zillow help article are recorded as blocked, and Christie's as a JS-only shell. Nothing was inferred for them beyond the clearly labelled secondary snippets.
- **Photography:**
  - **Licence:** Unsplash License only. Each image is credited in [ASSET_CREDITS.md](../../ASSET_CREDITS.md) (photographer, URL, licence).
  - **Content:** no identifiable people, recognisable buildings, landmarks, house numbers, street signs, agency boards or logos.
  - **Usage:** photos are presented as illustrative of a concept, never as a real listing.
  - **Paid downloads:** as with FORMA and AEROLUX, Unsplash images may not be redistributable unmodified in a paid download, so ship placeholders or confirm before selling.
- **Original graphics:** the schematic map, district shapes, floor plans, floor-plan glyphs, elevation drawing, icons and wordmark are original SVG drawn for VESTORA. **No map APIs, tiles or geodata** (no Google Maps, Mapbox, Leaflet or OpenStreetMap tiles). The city and districts are fictional and not traced from any real map.
- **Fonts:** Instrument Serif and Manrope, both SIL OFL 1.1, self-hosted via Fontsource.
- **Fictional data:**
  - all properties, the development, districts, advisors and journal notes are invented
  - **every property is labelled "Concept property · illustrative"**
  - prices are labelled **"Sample Asking Price"** (or "Sample monthly rent")
  - areas are marked "approx."
  - no real addresses, MLS or listing IDs, agents or brokerages
- **No fabricated credibility:** no testimonials, ratings, reviews, sales volumes, years-in-business, office counts, awards or press quotes.
- **No financial claims:** no valuations, investment returns, yield or appreciation claims, mortgage offers or calculators presented as advice. Computed "price per m²" is labelled illustrative.
- **Fair-housing-minded copy:** descriptions talk about the property (space, light, materials, features), never about who should live there. Avoid wording that implies a preferred buyer or household type.
- **Demo-only flows:**
  - viewing, seller and development forms are **previews**: no network request, no mailto unless `site.inquiryEmail` is set (empty by default), and no storage of personal data
  - each confirmation states that nothing was sent
  - favourites store **property IDs only** in localStorage
  - comparisons are session-only
- **No third-party scripts:** no analytics, CRM, chat, map or listing embeds.
- **Disclosure:** visible in the announcement line and footer, along the lines of "VESTORA is a fictional real-estate brand created for the DevEngine landing-page collection. Properties, prices, availability and advisors are illustrative." This is in addition to the standard DevEngine licence notice.
- **Contact details:** placeholder email (`.example` domain), phone and address, never dialable or deliverable.
