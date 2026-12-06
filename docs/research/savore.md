# SAVORÉ — research & art direction

> Slug: `savore` · App: `apps/savore` · DevEngine design #007 · Status: built (preview), 2026-12-06
> Research date: **2026-12-06**. A source is recorded as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed. Pages were read as text (WebFetch, plus a plain `curl` of the raw HTML where WebFetch returned nothing useful). **Images were not seen**, so any visual observations come from alt text, captions and filenames.

## 1. Brief and sources

- **Category:** contemporary fine dining. SAVORÉ is a **fictional** restaurant concept. It has no real address, chef, kitchen, awards or bookings.
- **Tagline:** "An Experience Beyond the Plate."
- **Audience:** guests planning a special-occasion dinner, private-dining hosts, and DevEngine buyers who are evaluating a hospitality landing-page design.
- **Conversions (all demo-only):** reserve a table (primary), view the tasting menu, and enquire about private dining.
- **Personality:** warm, unhurried, precise, quietly theatrical.

### 1.1 Access status

| # | URL | Access | Notes |
|---|-----|--------|-------|
| 1 | https://21st.dev/ | ✅ fetched OK | Homepage only; no category index exposed |
| 2 | https://launches.uicomet.com/products/uilora-bc1Uu | ✅ fetched OK | Listing page |
| 3 | https://www.uilora.com/get-started/web/templates | ✅ fetched OK | Lists truncated behind "Show more" |
| 4 | https://forgegui.com/create | ✅ fetched OK | Game-asset tool |
| 5 | https://uiverse.io/ | ❌ HTTP 403 | Not accessible, no observations |
| 6 | https://sceneai.art/ | ✅ fetched OK | Prompt titles only |
| 7 | https://kexsio.com/websites | ✅ fetched OK | Category list and item titles |
| 8 | https://designspells.com/ | ✅ fetched OK | Example titles only |
| 9 | https://nicelydone.club/library/screens | 🔒 sign-in wall | Not accessible, no observations |
| 10 | https://nomdining.com | ✅ fetched OK | Homepage text and alt text |
| 11 | https://www.disfrutar-enjoy.com/en | ❌ HTTP 523 (origin unreachable), also on the non-www host and via curl | Not accessible, no observations |
| 12 | https://noma.dk | ✅ fetched OK | Homepage text |
| 13 | https://www.alinearestaurant.com | ✅ fetched OK | Homepage text and link targets |
| 14 | https://thefatduck.co.uk | ✅ fetched OK | Homepage text and link targets |
| 15 | https://www.le-bernardin.com | ⚠️ JS-only shell | HTTP 200, but the HTML holds only the `<title>` and a script bundle. The raw source references `resy.com/embed.js` and a Resy venue URL. Nothing else observed |
| 16 | OpenTable — "Creating a restaurant website: Why it matters and how to nail it", https://www.opentable.com/restaurant-solutions/resources/?p=8890 (redirected from restaurant.opentable.com/resources/?p=8890) | ⚠️ timeout (two attempts, plus an AU variant at opentable.com.au/restaurant-solutions/resources/?p=68) | The full article could not be read. Section 2.7 uses **search-result snippets only**, labelled as such |
| 17 | haliviq.com Savelberg case study, https://haliviq.com/en/work/savelberg | ✅ fetched OK | Found through the haliviq.com/en/work index. Web search returned nothing |

## 2. Per-reference observations

These are abstract patterns only. No copy, layout, imagery or code is carried into SAVORÉ.

### 2.1 DevEngine design library (nine references)

| # | Reference | Relevant observation |
|---|-----------|----------------------|
| 1 | 21st.dev | Heroes, pricing, testimonials, inputs and dialogs. No menu, gallery or booking components named on the homepage. Inputs and dialogs suit a reservation sheet |
| 2 | Uilora on UIComet | General animated React / React Native library. Nothing hospitality-specific |
| 3 | Uilora templates | "Complete landing pages" and "Startup landing pages". No restaurant template named in the visible list |
| 4 | ForgeGUI | Game-asset generator. Not relevant to SAVORÉ |
| 5 | Uiverse | Not accessible, no observations |
| 6 | SceneAI | Gallery-type prompts ("Curved Image Gallery", "Stories in Light", "3D Infinite Coverflow Carousel"). No food or dining themes. Only an editorial image-strip idea is useful |
| 7 | Kexsio websites | Has a **Food & Drink** category. It lists a community dining site, a cafe and an interactive burger site (titles only; not opened). This confirms the category exists, not any layout |
| 8 | Design Spells | Sheet and page transitions (browsing transitions, bookmark sheets). Nothing restaurant-specific. Supports a sheet-style reservation panel |
| 9 | Nicelydone | Sign-in wall. Not accessible, no observations |

### 2.2 nomdining.com — fetched OK

- **Structure:** a brand intro, then gallery thumbnails linking to named sub-galleries, then reservation buttons, a summary, hours / address / phone.
- **Navigation:** seven items plus a four-language switcher. The footer has social links and a hiring link.
- **Menu:** none on the homepage. A separate menu page is linked. The copy describes a long multi-course tasting journey built on regional recipes and seasonal produce.
- **Reservation:** an internal reservation page, with no third-party widget named. The copy says a reservation is recommended for the tasting menu. No private-dining enquiry.
- **Storytelling:** heritage-led and poetic. It uses a script or writing system as a metaphor for preserving and evolving tradition.
- **Photography (alt text):** the exterior at dusk, the logo and an award badge. Gallery images have no alt text.
- **Typography / motion:** a small kicker heading above the main title, and multilingual glyph sets. No motion cues in the text.

### 2.3 disfrutar-enjoy.com — not accessible, no observations

### 2.4 noma.dk — fetched OK

- **Structure:** a header with wordmark, EN/DA toggle and a "Menu" button that opens a plain link list. Then a hero image carousel with prev/next controls and "Book a table", a newsletter, and a series of brand-extension blocks (products, coffee, book, sister venues, a non-profit, a TV title).
- **Storytelling:** a long open letter signed by "the entire team", plus a recap of a residency.
- **Utility footer:** address, phone with hours, map, booking and hours, careers, legal (including a health-inspection link) and a granular cookie-consent layer.
- **Menu:** no menu, dietary markers or tasting-menu description on the homepage.
- **Reservation:** links out to an external Tock page.
- **Voice:** personal and seasonal ("Friends,"). Understated and collective.
- **Photography:** alt text is empty. Filenames hint at ingredients, team and products (inference only).
- **Motion:** only the carousel controls are observable.

### 2.5 alinearestaurant.com — fetched OK

- **Structure:** a promo banner, the header, a hero with title and mailing-list sign-up, a dining-room intro, then a narrative. Next come **three experience cards** (separate rooms or formats), a gallery grid, contacts plus a second sign-up, careers and the footer.
- **Navigation:** a "Book a Table" dropdown split **by experience**, and an "About" dropdown (gallery, private events, group, careers, gift cards, FAQ). A cart icon is present. On mobile, a drill-down menu with "Back" links.
- **Menu:** no dishes or prices. The tasting menu is mentioned only generically.
- **Reservation:** OpenTable, with **one availability link per experience**. Private events have a dedicated page.
- **Voice:** formal and prestige-led, opening with recognition.
- **Typography:** uppercase section labels and mixed-case headings. Alt text is mostly filename-based (dining room, interiors).

### 2.6 thefatduck.co.uk — fetched OK

- **Structure:** hero, intro with a "View our menus" link, then a **menu index of tiles** (each experience, drinks, wine). After that come mood copy with adjectives, a dish image grid, a first-person chef statement with signature and illustration, a press quote, news, newsletter, sister restaurants and a utility footer.
- **Navigation:** an "Experiences" dropdown opened as a full overlay with a close control. A **persistent "Book a Table"** sits in the header and repeats down the page.
- **Menu:** experience menus are **HTML pages**. The wine list is a **dated PDF**. Courses have evocative names, and prices are per person. No dietary or allergen markers were observed.
- **Reservation:** an internal booking page, plus phone. The newsletter runs through SevenRooms. No private-dining enquiry was observed.
- **Voice:** playful, theatrical and sensory. Uses rhetorical questions and adjective lists, with themes of memory and discovery.
- **Typography:** manual line breaks in headings suggest large display type set in short lines.

### 2.7 le-bernardin.com — JS-only shell

- Only the page title and a reference to a Resy embed script and venue URL were observed. No layout, menu or voice observations.

### 2.8 OpenTable article — timeout (snippets only)

These points come from search-result snippets of OpenTable's own guides. The full text was not read.

- Booking should be "never more than two clicks away".
- Use plain HTML for menus and text so search engines can crawl them.
- Use descriptive image filenames and alt text.
- Basic accessibility helps guests with visual or motor impairments and also improves usability and search.
- Mobile-friendly design. A well-structured site helps local queries such as "private dining room [neighbourhood]".
- Caveat: this is a vendor guide that promotes its own booking tools.

### 2.9 haliviq.com — Savelberg case study, fetched OK

- **Subject:** an agency case study for a fine-dining restaurant website.
- **Brief:** match the price point, add online booking to cut phone reservations, present tasting menus and wine lists in two languages, let staff edit content, and answer guest FAQs out of hours.
- **Approach:** on-site discovery (service pace, plating, guest movement) shaped the layout and imagery, in place of a mood board.
- **Structure:** a photography-led home, a menu gallery, tasting / wine / seasonal pages built for quick scanning, and a chef & story page. **Booking is reachable within two clicks of any page.** Every page has a bilingual equivalent.
- **Visual direction:** "photography, spacing and typography set the tone", with large food images tuned to load fast. No typefaces, palette or motion are specified.

## 3. Menu patterns

| Pattern | Seen in | SAVORÉ decision |
|---------|---------|-----------------|
| Menus on separate pages, not the homepage | Nôm, Alinea, noma | Show the **full tasting menu on the landing page** as HTML. It is the centrepiece |
| HTML experience menus with a PDF wine list | Fat Duck | All content in HTML. An optional "Print menu" uses a print stylesheet, not a PDF |
| Several named experiences or formats | Alinea (rooms), Fat Duck (experiences) | Three fictional formats: **Tasting**, **Abridged**, **Chef's Counter**. One switcher, one data source |
| Evocative course names, per-person price | Fat Duck | Course number (Plex Mono, `01`–`09`), an evocative name, one plain-language line of components, and a single per-person price |
| Plain HTML for crawlability | OpenTable (snippet), Savelberg | Semantic `<ol>` of courses, with `<dl>` for wine pairing |
| Dietary markers | **Not observed** in any accessible reference | Add text-labelled markers (V, VG, GF, contains nuts / shellfish / dairy) with a legend, an `abbr` title and visible text. Never colour or icon alone. Add a "dietary adaptations on request" note, with no medical claims |
| Seasonal changes | Savelberg, noma (voice) | A "Season: Winter" label and a "menu changes with the season" note. No dates tied to real events |

Filters let the guest show vegetarian-adaptable courses and toggle wine pairing (non-alcoholic pairing as an equal option). Prices are fictional and marked "illustrative".

## 4. Reservation patterns

| Pattern | Seen in | SAVORÉ decision |
|---------|---------|-----------------|
| Third-party booking (OpenTable, Tock, Resy) | Alinea, noma, Le Bernardin (script reference only) | **No real widget.** An original demo reservation sheet (date, time, party size, format, occasion, dietary notes), then review, then "Demo — no booking was made" |
| One booking link per experience | Alinea | The format pre-selects in the sheet when it is opened from a menu card |
| Persistent "Book a Table" | Fat Duck, Savelberg (two clicks) | A sticky header CTA on desktop and a bottom action bar on mobile. Booking is one tap from anywhere |
| Phone as a fallback | Fat Duck, noma | A clearly fictional placeholder number. Never a dialable real number |
| Private events page | Alinea | A **private-dining enquiry form** on the page: event type, guests (range), preferred date, budget band (optional), message. Validated client-side with a demo confirmation |
| Booking notes (recommended, policies) | Nôm | A short policy list: arrival window, dietary notice period, cancellation. All wording is generic and fictional |
| Newsletter beside booking | noma, Alinea, Fat Duck | A single optional "Seasonal letters" sign-up in the footer, demo-only |

## 5. Storytelling & brand voice

- **Observed range:**
  - Heritage-poetic (Nôm).
  - Personal open letter (noma).
  - Prestige-first (Alinea).
  - Theatrical and sensory (Fat Duck).
  - Process-led discovery (Savelberg).
- **SAVORÉ voice:** quiet, sensory and second-person, about the guest's evening rather than the kitchen's accolades.
  - No awards and no press quotes.
  - Short declaratives; one sensory detail per paragraph.
  - **Narrative device:** "the evening as a sequence". The page follows one evening (arrival, the room, the menu courses, the cellar, the table's end) instead of a chef-biography arc.
  - **No named chef.** The kitchen is "the kitchen". Any people are fictional roles ("our sommelier"), not personas with biographies.

## 6. Food & interior photography direction

- **References emphasise:** dishes as close-ups, exterior at dusk, interiors and dining rooms, team and ingredients. A photography-led home loads quickly (Savelberg).
- **SAVORÉ direction:**
  - **Low-key, warm light:** deep shadows that fall off into burgundy and charcoal. One light source per frame.
  - **Subjects:** plated courses (top-down and 30°), hands mid-service (anonymous, no faces), glassware and pours, linen and ceramic textures, candlelit room details. No identifiable people, no signage, no recognisable venues.
  - **Treatment:** consistent warm grade, generous negative space, aspect ratios of 4:5 (course) and 3:2 (room), and one full-bleed image per section at most.
- **Source:** Unsplash License only. Each image is recorded in `ASSET_CREDITS.md` (photographer, URL, licence). Self-hosted as AVIF/WebP at responsive widths, with explicit dimensions to protect CLS. Descriptive alt text, as the OpenTable snippets advise.

## 7. Motion patterns

- **Observed:** a hero carousel with manual controls (noma), and full-screen overlay navigation and drill-down mobile menus (Fat Duck, Alinea). No other motion was observable from text. Design Spells supports sheet transitions.
- **SAVORÉ motion (CSS-first, slow and soft):**
  - Hero: a slow (8–12s) scale-down "settle" on the image and a line-by-line serif headline reveal.
  - Course list: each course fades and rises 8px as it enters, and the course number ticks in Plex Mono.
  - Format switcher: a cross-fade of the course list with a height transition.
  - Reservation sheet: slides up on mobile and in from the right on desktop. Focus is trapped and Escape closes it.
  - A thin copper rule draws in under section kickers.
  - **No autoplaying carousel.** Any gallery is user-controlled.
  - `prefers-reduced-motion`: all transitions stop and everything renders visible. Reveals apply only when `html.js` is present.

## 8. Original creative direction for SAVORÉ

- **Concept:** "the evening, in courses". The page reads like a printed menu card in a candlelit room. It moves from dark wine and burgundy bands (evening) to warm ivory (the menu card), and back to charcoal (the cellar and footer).
- **Palette:**

| Token | Hex | Use |
|-------|-----|-----|
| Deep Burgundy | `#401D28` | Primary dark bands, primary button fill |
| Dark Wine | `#281318` | Hero, reservation sheet backdrop |
| Charcoal | `#191716` | Footer, cellar section, body ink on light |
| Warm Ivory | `#F4EFE6` | Menu-card surface, text on dark |
| Cream | `#E8DDCE` | Alternate light band, card fills |
| Copper | `#AE8063` | Rules, course numbers on dark, focus ring on dark |
| Muted Gold | `#B49A71` | Kickers and small accents on dark only |
| Warm Grey | `#837D75` | Meta text on dark only. Check contrast on light and use a darker variant if under 4.5:1 |
| Soft White | `#FFFDF9` | Inputs, elevated surfaces |
| Border | `#D8CEC0` | Hairlines on light |

  Copper, Muted Gold and Warm Grey are likely below 4.5:1 on ivory. Reserve them for dark backgrounds or large text, and derive "-ink" variants for small text on light (the same approach as AURUM).

- **Typography:**
  - **Display:** Cormorant Garamond (OFL 1.1). Large, light weight, short manual line breaks, italic for one emphasised word per headline.
  - **UI / body:** Manrope (OFL 1.1).
  - **Course numbers, prices, times:** IBM Plex Mono (OFL 1.1), tabular.
- **Motif:** an original "É" accent mark as a monogram, and a thin copper rule with a small diamond, used as dividers between courses. No logos or marks derived from any reference.
- **Proposed structure:**
  1. Header.
  2. Hero ("An Experience Beyond the Plate.").
  3. The evening (sequence intro).
  4. The tasting menu: format switcher, nine courses, filters, pairing toggle.
  5. The room (interior photography).
  6. The cellar (pairing philosophy).
  7. Private dining (enquiry form).
  8. Visit (fictional hours, placeholder location).
  9. FAQ (dietary, dress, timing, children, accessibility).
  10. Final reservation CTA.
  11. Footer (fictional-concept disclosure and DevEngine licence notice).

### How SAVORÉ differs from each reference

| Reference | Their pattern | SAVORÉ |
|-----------|---------------|--------|
| Nôm | Heritage script metaphor, menu on a separate page, internal reservation page | No heritage or script narrative. Full menu on the landing page. A reservation sheet, not a page |
| noma | Brand-extension blocks, open letter, external Tock link, image carousel | No commerce blocks or letters. No carousel. Original demo booking sheet |
| Alinea | Prestige and awards first, OpenTable per experience, cart | No awards, no cart, no third-party embeds. Formats sit inside one menu component |
| Fat Duck | Theatrical voice, named chef statement, PDF wine list, tile menu index | Quiet second-person voice, no chef persona, no PDFs. One inline menu with formats |
| Le Bernardin | (Only a Resy embed observed) | No third-party scripts at all |
| Savelberg case study | Bilingual site, CMS, AI chatbot | Single-language static landing page. No chatbot. Data lives in a typed local file |
| DevEngine library | Generic components | Only abstract ideas (sheets, galleries) are used, rebuilt in original code |

No layouts, copywriting, imagery, logos, course names, menu structures or code from any reference are reproduced.

## 9. Responsive recommendations

- **Mobile navigation:** a full-height sheet menu with large serif links, a close button at 44×44px, focus trapping and body scroll lock. The header shows only the wordmark, the menu button and nothing else.
- **Bottom action bar (≤ 768px):** fixed "Reserve" (primary) plus "Menu" (secondary), with `padding-bottom: max(0.75rem, env(safe-area-inset-bottom))`. It hides while the reservation sheet or the mobile menu is open. Page content gets matching bottom padding so the footer is never covered. Use `viewport-fit=cover` in the meta viewport.
- **Tap targets:** at least 44×44px for primary controls, and never under 24×24px with spacing (WCAG 2.5.8). Filter chips at least 40px high.
- **Menu filters on small screens:**
  - The format switcher becomes a horizontally scrollable segmented control with scroll-snap and visible overflow cues.
  - Dietary filters collapse into a "Filter" button that opens a bottom sheet with checkboxes and a live result count.
  - The active filter state stays visible as removable chips above the course list.
- **Course rows:**
  - **Small screens:** the number above the name, with components wrapping beneath. Prices never wrap (`white-space: nowrap`).
  - **≥ 1024px:** a two-column menu card with a sticky course-format panel.
- **Images:** `sizes` tuned per breakpoint, art-directed crops (4:5 on mobile, 3:2 on desktop), and the hero image preloaded.
- **Viewport sweep:**
  - **Widths:** 320–430, 768, 1024, 1440 and 1600–2560 (content capped, backgrounds full-bleed).
  - **Landscape:** short landscape at 844×390, where the bottom bar must not cover the sheet's submit button.

## 10. Licensing & ethics

- **Nothing copied:** no proprietary designs, code, copy, menus, course names, images, logos or brand marks were taken from any reference. Observations are abstracted patterns only.
- **Inaccessible sources:** they are recorded as such, and nothing was inferred for them.
- **No real-world identities:** no real restaurant names, chefs, people, awards, stars, guide ratings, press quotes, reviews or addresses on the page. No "Michelin" or similar claims. Phone, email and location are clearly placeholder values.
- **No third-party booking embeds:** no OpenTable, Resy, Tock or SevenRooms scripts. All reservation and enquiry flows are demo-only, and each confirmation states that no booking or enquiry was sent.
- **Photography:** Unsplash License only. Each image is credited in [ASSET_CREDITS.md](../../ASSET_CREDITS.md), with no identifiable people and no recognisable venues or signage.
- **Fonts:** Cormorant Garamond, Manrope and IBM Plex Mono, all SIL OFL 1.1, self-hosted via @fontsource.
- **Disclosure:** a visible line in the hero area or footer, along the lines of "SAVORÉ is a fictional restaurant concept created for the DevEngine landing-page collection. Menu, prices and reservations are illustrative." This is in addition to the standard DevEngine licence notice.
- **Food safety:** dietary markers are informational demo labels. Copy must not promise allergen-free preparation.
