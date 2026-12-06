# PULSEFORM

DevEngine landing page **#008** (`@devengine/pulseform`). A premium boutique fitness and performance studio landing page for a **fictional** studio. It is built around a six-program training system, an interactive sample class schedule with a working booking-inquiry preview, fictional coach profiles and illustrative memberships.

> PULSEFORM is a fictional fitness and wellness studio concept developed for demonstration purposes. All schedules, memberships, facilities, coach profiles, and class booking interactions are illustrative.

- **Research & art direction:** [docs/research/pulseform.md](../../docs/research/pulseform.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Live preview:** [devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/pulseform/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/pulseform/) (after the next deployment)

## Brand & visual direction

- **Tagline:** *Find Your Stronger.*
- **Statement:** *Move with purpose. Train with intention. Discover what you're capable of.*
- **Philosophy:** *Strength is not a destination. It is a process.*
- **Concept: "a training system, not a gym template".**
  - **Grounds:** deep charcoal and carbon. Light neutral grounds are used selectively (manifesto, first visit, community, FAQ), and recovery has a softer, warm stone section with quieter type.
  - **Lime:** acid lime `#C8F31D` appears only on CTAs, selected/active states, metrics and highlights.
  - **Motifs:** a three-bar level meter (echoed by the wordmark) and a geometric CSS pattern per program, so the six programs are never identical cards.
- **Type:** Barlow Condensed 500/700/800 (uppercase display) and Manrope Variable (interface), both SIL OFL 1.1 via Fontsource. Times, durations, prices and counts use tabular numerals (`.num`).
- **Contrast refinements:**
  - Lime is never used as text on light grounds. **Lime-ink** `#4D6200` (5.9:1 on neutral) and **slate** `#596057` (5.6:1) are the text-safe accents there.
  - On dark grounds, lime is 14.5:1 on charcoal and grey `#A2A9A0` is 7.8:1.

## Sections

1. Announcement bar (dismissible for the page view, rotating message on mobile)
2. Navigation: Training / Classes / Coaches / Studio / Membership, then First Visit and **Book a Class**. Sticky, with the active section marked; full-screen mobile overlay with focus trap and scroll lock.
3. Hero "FIND YOUR STRONGER." with a separate portrait photo on mobile
4. Manifesto
5. Training system: six distinct program tiles leading to a detail panel
6. Featured sessions
7. Interactive class schedule
8. Class / session detail dialog
9. Coaches (four fictional profiles)
10. Studio (five conceptual areas)
11. Membership
12. First visit
13. Personal training
14. Community
15. Recovery
16. Gallery with lightbox
17. Journal
18. FAQ
19. Final CTA
20. Footer: disclosure, DevEngine licence notice, back to top

A mobile bottom action bar (First Visit / Book a Class) appears after the hero.

## How the demo works

- **Schedule** (`src/data/classes.ts`): the 27-session sample week from the brief.
  - **Filters:** day (radiogroup with arrow keys, defaults to today, plus "Whole week"), program, level, coach and search. Filters combine, with a clear button, a live result count and an empty state.
  - **Presets:** program tiles, coach profiles, the recovery section and footer links pre-filter the schedule.
  - **Honesty:** no availability or capacity is shown.
- **Booking inquiry:**
  - **Fields:** session, one of the next four dates for that weekday, start time (derived from the session), name, email, experience level and an optional note.
  - **Validation:** required fields, email format, selected session and a valid date. Focus moves to the first error.
  - **Result:** a summary plus the exact sentence *"Your class inquiry preview is ready. This is a demonstration experience; no actual class reservation has been created or sent."*
- **Membership** (`src/data/memberships.ts`): Starter $29, Core $89/month and Unlimited $139/month, all labelled demonstration prices.
  - **Controls:** a plan selector (radiogroup), a detail view, an introductory-package choice and a comparison table that highlights the selected plan.
  - **Inquiry:** a dialog that states no payment, account or membership is created. Personal training uses the same dialog as a consultation inquiry.
  - **No billing selector:** there is no second honest set of prices to switch to.
- **Privacy:** nothing is sent, stored or persisted, and nothing is requested from third parties. Forms ask visitors not to enter health information.
- **Mailto:** a mailto option appears only if `site.studioEmail` is set. It is empty by default.

## Motion

Hero image wipe and headline line reveal, nav underline, program detail swap, schedule day/filter row stagger, coach hover/press shift, studio image mask reveals, membership selection lift, gallery transitions, FAQ animation, first-visit reveals, final CTA entrance and smooth back-to-top.

Everything uses CSS and an IntersectionObserver. Under `prefers-reduced-motion: reduce`, content is visible immediately and the rotating announcement stops.

## Images

32 Unsplash-licence photos (credits in [ASSET_CREDITS.md](../../ASSET_CREDITS.md#pulseform)). To regenerate the AVIF + WebP renditions:

```bash
bash apps/pulseform/scripts/build-images.sh   # needs sips, cwebp, avifenc
```

`src/data/images.ts` holds the intrinsic sizes, alt text and focal points. `vite.config.ts` preloads the hero image for each crop and the Barlow Condensed 800 face.

## Develop

```bash
pnpm --filter @devengine/pulseform dev
pnpm --filter @devengine/pulseform lint
pnpm --filter @devengine/pulseform typecheck
pnpm --filter @devengine/pulseform build
```

## Licence

Original DevEngine design. The standard DevEngine licence notice is rendered in the footer (`src/components/layout/LicenceNotice.tsx`); keep its wording unchanged.
