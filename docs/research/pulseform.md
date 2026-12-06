# PULSEFORM — research & art direction

> Slug: `pulseform` · App: `apps/pulseform` · DevEngine design #008 · Status: research, 2026-12-06
> Research date: **2026-12-06**. A source is recorded as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed. Pages were read as text (WebFetch, plus a plain `curl` status check where WebFetch failed). **Images and video were not seen**, so any visual observations come from alt text, captions and filenames. Homepages only, unless stated; no booking flows were entered.

## 1. Brief and sources

- **Category:** premium boutique fitness & performance studio. PULSEFORM is a **fictional** studio concept. It has no real address, coaches, members, schedule or bookings.
- **Tagline:** "Find Your Stronger."
- **Audience:** first-timers looking for a class this week, returning athletes comparing memberships, and DevEngine buyers evaluating a fitness landing-page design.
- **Conversions (all demo-only):** book an intro class (primary), browse the schedule, compare memberships, and send a general enquiry.
- **Personality:** direct, energetic, disciplined, welcoming. Performance without intimidation.

### 1.1 Summary

Every accessible studio brand puts a single first-visit CTA in the header ("Book Your First Class", "Start Your Trial", "Book a Bike", "Join Today"), and every one of them routes that CTA **location-first** to a studio finder. **None showed a schedule, class filters or prices on the homepage** (SoulCycle's limited-time intro price is the one exception). The UX articles, by contrast, put the schedule at the centre of the site, ask for filters and honest pricing, and warn against outcome claims. PULSEFORM, being a single fictional studio, can skip the location step and put a working (demo) timetable, intro offer and plan comparison on the landing page itself.

### 1.2 Access status

| # | URL | Access | Notes |
|---|-----|--------|-------|
| 1 | https://21st.dev/ | ✅ fetched OK | Homepage only; section names |
| 2 | https://launches.uicomet.com/products/uilora-bc1Uu | ✅ fetched OK | Listing page |
| 3 | https://www.uilora.com/get-started/web/templates | ✅ fetched OK | 6 of 21 + 6 of 9 templates visible; rest behind "Show more" |
| 4 | https://forgegui.com/create | ✅ fetched OK | Game-asset tool |
| 5 | https://uiverse.io/ | ❌ HTTP 403 | Not accessible, no observations |
| 6 | https://sceneai.art/ | ✅ fetched OK | Prompt titles only |
| 7 | https://kexsio.com/websites | ✅ fetched OK | Category list and item titles |
| 8 | https://designspells.com/ | ✅ fetched OK | Example titles only |
| 9 | https://nicelydone.club/library/screens | 🔒 sign-in wall | Not accessible, no observations |
| 10 | https://www.barrys.com/ | ✅ fetched OK | Homepage text and alt text |
| 11 | https://www.equinox.com/ | ✅ fetched OK | Homepage text; all alt text empty |
| 12 | https://f45training.com/ | ✅ fetched OK | Homepage text; photo alt text empty |
| 13 | https://www.soul-cycle.com/ | ✅ fetched OK | Homepage text; "Upcoming Theme Rides" returned "No Rides data found" (client data not rendered) |
| 14 | https://www.nike.com/ntc-app | ✅ fetched OK | No redirect or block observed. Official Nike Training Club app page |
| 15 | https://designify.design/blog/fitness-website-design | ✅ fetched OK | Full article |
| 16 | https://designify.design/blog/gym-website-features | ✅ fetched OK | Full article |
| 17 | https://www.finewright.com/guide-gym-website | ❌ HTTP 404 (WebFetch and plain `curl`, www and non-www; the finewright.com homepage also returned 404) | Not accessible, no observations |
| 18 | https://www.glofox.com/blog/how-to-create-a-great-gym-website-right-now/ | ✅ fetched OK | Vendor article; heavy self-promotion noted |

## 2. Observations from DevEngine references

These are abstract patterns only. No copy, layout, imagery or code is carried into PULSEFORM.

| # | Reference | Relevant observation |
|---|-----------|----------------------|
| 1 | 21st.dev | Heroes, **pricing sections** ("Twenty pricing tables"), testimonials, buttons, inputs, dialogs. No schedule, tab or fitness components named. Confirms pricing tables and dialogs as common building blocks; PULSEFORM builds its own |
| 2 | Uilora on UIComet | General animated React / React Native library (700+ components). Nothing fitness, schedule or pricing-specific named |
| 3 | Uilora templates | Visible names lean expressive ("Brutalism", "Kinetic", "Energy Beam", "Controlled Chaos"). No gym or booking template visible. "Kinetic" / "Brutalism" signal that bold condensed type is a familiar landing idiom, so PULSEFORM must earn distinction through structure, not just type |
| 4 | ForgeGUI | Game-asset generator. Not relevant |
| 5 | Uiverse | Not accessible, no observations |
| 6 | SceneAI | Hero / gallery prompt titles. No clear fitness theme ("Fitora Perfect Fit" is ambiguous). Titles include "Velora" and "Nexora", names shared with prior DevEngine designs; PULSEFORM avoids any SceneAI title |
| 7 | Kexsio websites | No fitness or sports category; nearest is Health & Medical (one item, "Beauty Shop"). Gap confirms a fitness design adds range to a template collection |
| 8 | Design Spells | "Effort picker animations" (a fitness app) and calendar "day highlight" entries (titles only). Supports a tactile day selector and an intensity indicator; no animation details observed |
| 9 | Nicelydone | Sign-in wall. Not accessible, no observations |

## 3. Observations from fitness brands

### 3.1 Barry's — fetched OK

- **Identity:** uppercase short headings; "Try the best workout in the world™"; "Join the hustle"; "Go at your pace". Energetic but stresses options and modifications.
- **Structure:** sale banner, header, app promo, hero with "What to Expect in Your First Workout", the two class formats (Run / Lift) with a "PRO TIP", instructors, amenities, community stats with three testimonials, newsletter, footer.
- **Class discovery:** location-first ("Find a Barry's Near Me" → studio list). No schedule or filters on the homepage.
- **First-timer journey:** "Book Your First Class" repeated in header, hero, instructor section and footer. Newsletter asks "First Time to Barry's?" (yes/no). Instructor copy invites newcomers to say if they are new, returning or working around an injury.
- **Instructors:** a section describing what instructors do (cue every interval, options for every level). No individual names on the homepage.
- **Booking / membership:** no prices or packs on the homepage. Gift cards and loyalty in the footer.
- **Photography (alt text):** generic ("Run", "Lift", "Hit your stride", "Fuel Bar"). No description of people or setting.

### 3.2 Equinox — fetched OK

- **Identity:** aspirational luxury ("It's Not Fitness. It's Life.", "High-Performance Living", "One Membership. Limitless Potential.").
- **Structure:** header with "Visit a club" + "Join Today", rate-lock promo, hero, club count, membership, 11 class-name tiles, experiences (PT, Pilates, Spa, Shop), closing tagline.
- **Class discovery:** class tiles by name only; no times, filters or booking on the homepage. Classes framed as included with membership.
- **First-timer journey:** "Your first session is on us" for personal training and Pilates; $0 initiation promo with terms link. No trial or day pass.
- **Coaches:** generic "coach" / "certified Instructor" language; nobody named.
- **Membership:** single membership framed by inclusions; **no prices shown**.
- **Photography:** all alt text empty. Filenames suggest sauna, studio, spa, class types (filenames only).

### 3.3 F45 Training — fetched OK

- **Identity:** "Global Gym. Local Community.", "Backed by Science", "Results Intensified". Promotional tone with exclamation points.
- **Structure:** header with "Class Schedule", "Book a Class", "Start Your Trial"; HSA/FSA banner; video hero; community; media carousel with play/pause; science section; workout section; text band; six testimonials; app; footer (including "Cancel Membership").
- **Class discovery:** "Find A Gym" / "Find A Studio" and region selector. Schedule link present but no timetable on the homepage.
- **First-timer journey:** "Start A Trial" repeated throughout. Workout described as "for all ages and every body".
- **Trainers:** "attention of a certified personal trainer"; nobody named or pictured in text.
- **Membership:** no prices or tiers. A visible cancellation route that states notice periods may apply — a transparency pattern worth noting.
- **Photography:** photo alt text empty; only logos and icons labelled.

### 3.4 SoulCycle — fetched OK

- **Identity:** "Welcome to SOUL", rhythm-riding that "challenges your body, frees your mind, and feeds your soul"; "Come as you are".
- **Structure:** region selector (NYC), hero with intro offer, strength-format banner, three numbered experience points, "New to SoulCycle?" articles, booking prompt, theme rides (empty at capture), promo blocks, app, footer.
- **Class discovery:** "Book a Bike" → studio list; region set in the header.
- **First-timer journey:** **the only brand with a visible intro price** ("two weeks of unlimited rides for $89", limited time) plus "First Time Rider Offers" and arrival guidance ("Arrive 15 minutes early for bike setup") with a class-arc description (warm-up, rhythm, strength, cool-down).
- **Instructors:** a dedicated nav item and a "Browse Instructors" link; copy stresses diversity and playlists.
- **Membership:** "Buy Series" (packs) in the menu; gift cards in the footer.
- **Photography (alt text):** non-descriptive ("samyhero", "Find Your Rhythm", "Our Community").

### 3.5 Nike Training Club (app page) — fetched OK

- **Identity:** inclusive and conversational ("Training For Every Body and Mind", "Expand What Health Means"); wellness beyond appearance.
- **Programs:** "Start Anywhere. Meet Any Goal." — progressive programs; styles named (HIT, Yoga, Bodyweight Burn). Level / duration taxonomy not described on the page.
- **Trainers:** a carousel of six profiles, each with name, headshot, **first-person bio** and link. Bios focus on approachability and mindset, **not credentials**. This is the closest reference to PULSEFORM's coach cards.
- **CTAs:** "Download the App" plus explore links. Not a studio; no booking.
- **Photography (alt text):** generic app alt text; trainer slides labelled by number only.

### 3.6 Cross-brand summary

| Dimension | Pattern observed |
|-----------|------------------|
| Primary CTA | One first-visit CTA, repeated in header, hero and footer (all five) |
| Class discovery | Location-first studio finder (Barry's, F45, SoulCycle, Equinox). No homepage timetable anywhere |
| Intro offer | Visible price only at SoulCycle; "first session free" at Equinox; "trial" at F45; no offer detail at Barry's |
| Coaches | Described collectively on studio sites; individually (first-person bio) only at NTC |
| Pricing | Hidden on all homepages except one limited-time offer |
| Social proof | Testimonials and member counts (Barry's, F45). PULSEFORM will not use these (§12) |
| Alt text | Empty or generic on every brand — an accessibility gap PULSEFORM should close |

## 4. Fitness branding insights

- **Voice spectrum:** luxury-aspirational (Equinox), hustle-energetic (Barry's), community-promotional (F45), soulful-rhythmic (SoulCycle), inclusive-wellness (NTC).
- **Common devices:** short uppercase headlines, imperative verbs, trademark-style superlatives ("best workout in the world"). PULSEFORM avoids superlatives and unverifiable claims.
- **Inclusivity copy works hardest near the first-timer CTA** ("Go at your pace", "for all ages and every body", "Come as you are", "meet you where you're at").
- **PULSEFORM voice:** confident, second-person, specific about the session rather than the result. "Forty-five minutes. Barbell, sled, your pace." Not "Transform your body." No calorie, weight-loss or medical language.
- **Name logic:** PULSE (effort, rhythm, cardio) + FORM (technique, strength, shape of movement). The wordmark is set in Barlow Condensed with a single lime "pulse" tick — original, not derived from any reference mark.

## 5. Schedule & booking UX patterns

| Question | Finding | PULSEFORM decision |
|----------|---------|--------------------|
| How fast can someone find a class? | On every accessible brand homepage, at least 2 steps (studio finder → location → schedule) before a class is visible. Designify asks for one tap from any page | **Zero extra steps:** the timetable is a section on the landing page, reachable from a header "Schedule" link and the mobile bottom bar. Today is selected by default |
| Mobile timetable | Not observable on any brand homepage. Designify: default to today and the next few days; test the flow on a phone and count taps | Horizontal scroll-snapped **day selector** (7 days, today first), then **stacked class rows** (time · program · coach · level · spots) |
| Filters | Designify: time of day and class type first, then coach and location | Filter chips for **program**, **level**, **coach** and **time of day** (Morning / Midday / Evening). Day sits above as the primary axis. On mobile, secondary filters open in a bottom sheet with a live result count; active filters stay visible as removable chips |
| Beginner signal | Designify: flag beginner-friendly classes | A text "Intro-friendly" tag on suitable rows, plus a "First visit" filter preset |
| Availability | Designify: show availability honestly; offer waitlist or next option when full | Illustrative "spots left" text; full classes show "Waitlist (demo)" and suggest the next session of the same program |
| Intro offer visibility | SoulCycle shows a price in the hero; Designify: state intro requirements before class selection; Glofox: trial as main conversion | One fictional intro offer ("Intro Week, 3 classes", illustrative price) stated in the hero, above the timetable, and in the booking sheet |
| Inquiry path | Glofox: short lead form (name, email, phone) that says what happens next. Designify gym-features: phone, email or simple form | A short enquiry form (name, email, interest, message) with a "Demo — nothing was sent" confirmation. Placeholder contact details only |
| Booking flow | Brands use external studio pages / apps; articles name Mindbody, Glofox, Wodify widgets | **No third-party widget.** Original booking sheet: class summary → name/email → "first visit?" toggle → review → "Demo — no booking was made" |

Times use tabular numerals (`font-variant-numeric: tabular-nums`) so columns align. The schedule data is one typed local file; the week is generated relative to the current date so the demo never looks stale.

## 6. Membership comparison patterns

- **Observed:** no brand homepage showed plans or prices. Equinox frames one membership by inclusions; SoulCycle sells series (packs); F45 exposes a cancellation route. Articles recommend 2–3 plans named by what they include, plain-language commitment and cancellation terms, packs and drop-ins kept separate, and the intro offer shown alongside.
- **PULSEFORM decision:**
  - **Three plans** (illustrative names, e.g. Ten-Pack, Unlimited, Performance), each a card listing inclusions as text, with price in tabular numerals and a "per month" / "per pack" unit.
  - The middle plan is marked "Most flexible" with a lime border and label, not a lime-filled card.
  - A compact comparison table below the cards (rows: classes, booking window, guest passes, recovery access, freeze option, commitment). Ticks always have text equivalents.
  - **Intro offer** shown as a separate slim band above the plans; **drop-in** as a single line below.
  - Plain-language terms line per plan ("Cancel with 30 days' notice — illustrative").
  - Monthly / annual toggle optional; if used, the saving is shown as an amount, never as an exaggerated percentage badge.
  - Every price labelled "illustrative"; no currency claims tied to a real market.

## 7. Trainer/coach presentation patterns

- **Observed:** studio brands describe coaches collectively (cue every interval, options for every level, encouraging, playlists). NTC shows individual profiles with name, headshot and a short first-person bio focused on approachability. Designify: real photos and bios describing what training with each coach is like.
- **PULSEFORM decision:**
  - Four to six **fictional** coaches. Card: portrait (4:5), first name + last initial, the programs they lead (program chips), a one-line coaching style in their voice, and a "See their classes" link that filters the timetable by coach.
  - **No certifications, credentials, athletic records or years-of-experience claims.** Bios are illustrative and say so in the section footnote.
  - Portrait photos are Unsplash images of people in training settings; names are invented and not presented as the photographed person's identity beyond the demo context. A credit line notes stock photography.
  - Coach grid is horizontally scrollable on mobile (scroll-snap, visible overflow cue), 3-column on desktop.

## 8. Studio photography direction

- **Observed:** all brand alt text was empty or generic, so no photographic style could be verified. Articles favour authentic photos of real spaces, coaches and members over polished stock.
- **PULSEFORM direction:**
  - **People:** diverse bodies, genders, abilities, ages and skin tones. Include adaptive training and older athletes as ordinary participants, not as a separate "inclusive" moment.
  - **Action:** authentic effort mid-movement (barbell setup, sled push, rower, cycling, mobility flow, foam-roll recovery). Chalk, sweat, concentration; not posed smiling-at-camera stock.
  - **No before/after imagery**, no body-measurement framing, no shirtless "transformation" shots.
  - **Light:** high-contrast natural or practical light; deep shadows that sit well on the charcoal palette. Neutral grade, no colour wash, no lime tint applied to photos.
  - **Spaces:** generic training floors and equipment with no visible gym signage, logos or recognisable venues.
  - **Crops:** 4:5 portraits (coaches, programs), 16:9 / 3:2 for the hero and studio band. One full-bleed image per section at most.
  - **Alt text:** descriptive, naming the movement and setting ("Woman in her fifties driving a weighted sled across a dark training floor"), closing the gap observed in every reference.
  - Self-hosted AVIF/WebP at responsive widths, explicit dimensions, hero preloaded.

## 9. Motion ideas

- **Observed:** a media carousel with play/pause (F45), video heroes (Barry's, F45), a slide carousel (NTC). Design Spells lists an "effort picker" animation (title only).
- **PULSEFORM motion (CSS-first, restrained, quick):**
  - Hero: headline lines slide up 12px and fade in sequence (≤ 600ms total). A static hero image; **no autoplay video**.
  - A thin lime "pulse" line draws once under the hero tagline — the only signature animation.
  - Day selector: the active indicator slides between days (transform only); timetable rows cross-fade on change.
  - Program cards: on hover/focus, the program's pattern shifts a few pixels; no tilt, no glow.
  - Booking sheet: slides up on mobile, in from the right on desktop; focus trapped, Escape closes.
  - Numbers (spots left, prices) do not count up; they render as final values.
  - **No autoplaying carousels.** Any horizontal list is user-scrolled.
  - `prefers-reduced-motion`: all transitions are removed and content renders visible. Reveal classes apply only when `html.js` is present.

## 10. Mobile-first recommendations

- **Header:** wordmark, "Book intro" text button and menu button only. Full-height sheet menu with large condensed links, 44×44px close control, focus trap, body scroll lock.
- **Day selector:** horizontal scroll-snap strip of day pills (weekday + date in tabular numerals), today first and auto-scrolled into view, `aria-pressed` on the active day, visible overflow fade.
- **Class rows:** stacked — time (large, tabular) on the left; program name, coach and level beneath; spots and a "Book" button on the right. At ≥ 1024px, rows become a table-like grid with columns.
- **Booking:** the booking sheet is full-width on mobile with a full-width primary submit button; the submit stays visible above the keyboard.
- **Bottom action bar (≤ 768px):** fixed "Book intro" (primary, lime) + "Schedule" (secondary), `padding-bottom: max(0.75rem, env(safe-area-inset-bottom))`, `viewport-fit=cover`. Hidden while a sheet or the menu is open; page content gets matching bottom padding.
- **Targets:** minimum 24×24px with spacing (WCAG 2.5.8) everywhere; primary controls and filter chips at least 44px high.
- **Plans:** cards stack; the comparison table becomes a per-plan accordion or a horizontally scrollable table with a sticky first column.
- **Performance:** no video, no third-party scripts, lazy-loaded below-fold images. Test the full booking flow at 320px and on a short landscape viewport (844×390).
- **Viewport sweep:** 320–430, 768, 1024, 1440, 1600–2560 (content capped, backgrounds full-bleed).

## 11. Original PULSEFORM design direction

- **Concept:** "the training floor at 6 a.m." Dark, focused, disciplined surfaces where lime marks only what you can act on — the next class, the button, the active day. The page reads like a well-run studio: clear timetable, clear plans, coaches you can picture.

### 11.1 Palette

| Token | Hex | Use |
|-------|-----|-----|
| Deep Charcoal | `#111311` | Default page background (dark sections) |
| Carbon Black | `#090B09` | Hero, footer, booking sheet backdrop |
| Elevated Surface | `#1C211C` | Cards, class rows, sheets |
| Graphite | `#303630` | Inputs, inactive chips, dividers on dark |
| Acid Lime | `#C8F31D` | Primary CTA fill, active day / chip, focus ring on dark |
| Electric Lime | `#D8FF4E` | Hover / pressed state of lime controls only |
| Soft Lime | `#EAF5C5` | Tags and highlight backgrounds on light sections |
| Clean White | `#F7F8F4` | Primary text on dark, light-section surfaces |
| Muted Grey | `#A2A9A0` | Meta text on dark (check ≥ 4.5:1 on each surface) |
| Border Grey | `#353C35` | Hairlines and card borders on dark |
| Neutral Background | `#EDEFE8` | Light bands (plans, FAQ) for rhythm |

- **Lime rules:** used only for CTAs, active states and small highlights. Never a full-section background, never body text on light, never a gradient. Text on lime is Carbon Black. **No glow, neon blur, gradients or drop-shadow halos.** Muted Grey and Acid Lime must not carry small text on Neutral Background / Clean White; derive darker "-ink" variants where needed (same approach as AURUM and SAVORÉ).

### 11.2 Typography

- **Display:** Barlow Condensed (OFL 1.1), bold/extra-bold, uppercase, tight leading for headlines and program names.
- **UI / body:** Manrope (OFL 1.1).
- **Numerals:** tabular figures for times, dates, prices and spots (`tabular-nums`; Barlow Condensed for large times).
- Self-hosted via @fontsource.

### 11.3 Six programs, six treatments

Each program keeps the same card structure and palette; the distinction comes from an original geometric pattern and an intensity marker, never from new colours.

| Program | Focus | Visual treatment |
|---------|-------|------------------|
| FORM | Strength | Heavy horizontal bars (stacked plates), solid fill blocks |
| DRIVE | HIIT | Diagonal chevrons at a sharp angle, interval-tick markers |
| BASE | Functional | Square grid / floor-tile lattice |
| RIDE | Cycling | Concentric circles and a cadence arc |
| FLOW | Mobility | Smooth sine-wave lines |
| RESTORE | Recovery | Sparse dots with wide spacing, lowest-contrast pattern |

Intensity is shown as a 1–5 segmented bar with a text label ("Intensity 4 of 5"). The pattern appears on program cards, as a thin strip on matching timetable rows and in the booking sheet header.

### 11.4 Proposed structure

1. Header (sticky, "Book intro" CTA).
2. Hero ("Find Your Stronger.", intro offer line, Book intro + View schedule).
3. Programs (six cards).
4. Schedule (day selector, filters, class rows, booking sheet).
5. First visit (what to expect, what to bring, arrival time — numbered steps).
6. Coaches (fictional profiles).
7. Memberships (intro band, three plans, comparison table, drop-in line).
8. The studio (photography band, amenities as text list).
9. FAQ (first visit, levels, cancellations, accessibility, kit).
10. Enquiry form.
11. Footer (fictional-concept disclosure, DevEngine licence notice).

### 11.5 How PULSEFORM differs from each reference

| Reference | Their pattern | PULSEFORM |
|-----------|---------------|-----------|
| Barry's | Red-room branding, location-first CTA, superlative tagline, testimonials and member count | Charcoal + lime, single fictional studio, timetable on-page, no superlatives, no testimonials or counts |
| Equinox | Luxury lifestyle voice, hidden prices, spa / hotel extensions | Performance-practical voice, illustrative prices visible, no lifestyle extensions |
| F45 | Global network, science and media claims, testimonials, video hero | One studio, no science/media claims, no testimonials, static photography |
| SoulCycle | Rhythm/soul voice, region selector, series packs, theme rides | Six-program system, no region step, plan comparison, no themed events |
| Nike Training Club | App download funnel, real trainer profiles, retail cross-sell | Studio booking funnel, fictional coaches with illustrative bios, no retail |
| DevEngine library | Generic heroes, pricing tables, expressive templates | Original components only; patterns (pricing cards, sheets) rebuilt from scratch |

### 11.6 How PULSEFORM differs from prior DevEngine designs

| Design | Its direction | PULSEFORM |
|--------|---------------|-----------|
| AURUM | Fintech minimalism, calm data surfaces | Kinetic, condensed uppercase type; dense actionable timetable rather than calm dashboards |
| SAVORÉ | Culinary luxury, burgundy / ivory, serif, slow motion | Charcoal / lime, condensed sans, quick restrained motion; booking is frequent, not occasional |
| VELORA | Fashion editorial, image-led layouts | Utility-led: schedule and plans are the centrepiece; photography supports, not leads |
| NEXORA | AI futuristic tech, glow and depth | Explicitly no glow, neon or gradients; flat, physical, gym-floor materials |

No layouts, copy, imagery, logos, class names, schedules or code from any reference are reproduced.

## 12. Asset licensing decisions & ethics

- **Nothing copied:** no proprietary designs, code, copy, class formats, program names, images, logos or marks were taken from any reference. Observations above are abstracted patterns only.
- **Inaccessible sources** (Uiverse, Nicelydone, Finewright) are recorded as such; nothing was inferred for them.
- **Photography:** Unsplash License only. Each image is credited in [ASSET_CREDITS.md](../../ASSET_CREDITS.md) (photographer, URL, licence). No visible real gym names, logos, signage or branded equipment in frame.
- **No real-world identities:** no real gym, studio, franchise or brand names on the page. PULSEFORM, its programs and its coaches are fictional.
- **Coaches:** fictional names with illustrative bios. **No certifications, qualifications, athletic records or credentials.** Stock portraits are not presented as real staff.
- **No social proof:** no testimonials, star ratings, reviews, member counts, class-count milestones or press mentions.
- **No outcome or health claims:** no weight-loss, calorie, "transformation", performance-gain, medical, injury-rehab or therapeutic claims. RESTORE is described as recovery-focused sessions (stretching, mobility, breathing), not treatment. A short "consult a professional if you have a health condition" line in the FAQ, without implying medical supervision.
- **Demo disclosure:** visible near the hero or schedule and in the footer, along the lines of "PULSEFORM is a fictional studio created for the DevEngine landing-page collection. Schedule, prices, coaches and bookings are illustrative." Booking and enquiry confirmations state that nothing was booked or sent.
- **No third-party scripts:** no Mindbody, Glofox, Wodify or similar embeds; no analytics added by this design.
- **Contact details:** clearly placeholder email, phone and address; never a dialable real number.
- **Fonts:** Barlow Condensed and Manrope, both SIL OFL 1.1, self-hosted via @fontsource.
- **Vendor bias:** the Glofox article promotes its own platform throughout; only platform-neutral advice from it was used.
