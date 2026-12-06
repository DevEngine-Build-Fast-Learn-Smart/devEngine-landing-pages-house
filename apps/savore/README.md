# SAVORÉ

DevEngine landing page **#007** (`@devengine/savore`). A premium contemporary fine-dining landing page for a **fictional** restaurant. It is built around an interactive eight-course tasting journey, a real HTML menu with dietary filters and dish details, and an honest reservation preview.

> SAVORÉ is not a real restaurant. There is no venue, address, chef, booking system or beverage sales behind it. All menus, dishes, prices, venue imagery and reservation experiences are illustrative.

- **Research & art direction:** [docs/research/savore.md](../../docs/research/savore.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Live preview:** [devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/savore/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/savore/) (after the next deployment)

## Brand & visual direction

- **Tagline:** *An Experience Beyond the Plate.*
- **Statement:** *A thoughtful expression of season, artistry, and the pleasure of dining.*
- **Concept: "an evening, in courses".** Dark wine and burgundy for evening sections, warm ivory and cream for daylight sections, and copper used only as a fine accent. Three recurring motifs: arched image frames, a circular "plate" frame in the journey, and a copper lozenge ornament.
- **Type:** Cormorant Garamond Variable (roman + italic) for display, Manrope Variable for the interface, IBM Plex Mono for course numbers and prices. All are SIL OFL 1.1 and self-hosted via Fontsource.
- **Colour:** burgundy `#401D28`, wine `#281318`, charcoal `#191716`, ivory `#F4EFE6`, cream `#E8DDCE`, soft white `#FFFDF9` and border `#D8CEC0`.
  - **Contrast refinements:** the brief's copper `#AE8063` and warm grey `#837D75` are about 3:1 on ivory, so they are used only for graphics or on dark grounds.
  - **Text-safe variants on light grounds:** copper-ink `#7A4F33` (6.1:1 on ivory, 5.2:1 on cream) and muted `#655E56` (5.6:1).
  - **On dark grounds:** gold `#B49A71` (6.5:1 on wine) and mist `#B8ACA0` (7.9:1).

The page runs through these sections:
1. Announcement bar
2. Navigation (Our Philosophy / The Menu / Experiences / Our Space / Journal, Reservations)
3. Hero, with a separate portrait crop for mobile
4. Philosophy
5. The SAVORÉ Journey
6. The Menu
7. Signature dishes
8. Ingredients
9. The SAVORÉ Kitchen
10. Beverage pairings
11. Our Space
12. Private dining & experiences
13. Guest experience
14. The Table (gallery)
15. Reservation
16. Journal
17. FAQ
18. Final CTA
19. Footer with the concept disclosure and the DevEngine licence notice

## Interactive features (all local, all demo)

- **Tasting journey:**
  - Eight courses as WAI-ARIA tabs. Arrow keys, Home and End move between them; previous and next buttons are also provided.
  - Shows a "Course 03 / 08" counter, plus each course's key ingredient and both a cellar pairing and a non-alcoholic garden pairing.
  - "View dish details" opens the matching dish. The whole journey is labelled conceptual / illustrative.
- **Menu:**
  - 20 items across 8 categories: The Opening, Small Plates, From the Garden, Seafood, Main Course, Desserts, The Tasting Journey and Beverage Pairings.
  - Controls: category switching (plus All), six dietary filters (Vegetarian, Vegan, No seafood / dairy / gluten / nuts), ingredient search, Reset, a live result count for screen readers, and an empty state.
  - Every item lists its markers in text, and there is a key.
- **Dish detail dialog:**
  - Shows the illustrative price, story, ingredients, dietary markers, allergens and the mandatory allergen disclaimer.
  - Optional second photo.
  - "Reserve an Experience" pre-selects the tasting journey for tasting items.
- **Private dining:**
  - Five experiences as vertical tabs: Private Dining, Celebrations, Chef's Table, Seasonal Tasting and Events.
  - Each shows an illustrative capacity.
  - "Make an Inquiry" pre-selects *Private dining inquiry* in the form and scrolls to it.
- **Gallery lightbox:** previous/next buttons, arrow keys, swipe, Escape and backdrop close, a counter and captions. Focus is trapped and restored by the native `<dialog>`.
- **Reservation preview:**
  - Fields: date (today or later), preferred time, guests, experience (Standard dining / Tasting journey / Private dining inquiry), name, email, dietary requirements and special requests.
  - Inline validation; focus moves to the first invalid field.
  - Output: a summary titled "Reservation Preview Prepared", with both demo statements.
  - No reference numbers, no availability and no network request. A mailto option appears only if `site.reservationEmail` is configured, and it is empty by default.
- **Journal:** five original articles open in a reading dialog.
- **FAQ:** nine honest answers in native `<details>`.
- **Mobile:**
  - Full-screen navigation overlay with focus management and scroll lock.
  - Fixed bottom bar (View Menu / Reservation Inquiry) that appears after the hero and respects safe areas.

## Data model

Content lives in `src/data/`:
- **`menu.ts`:** categories, dietary markers, filters and 20 `MenuItem`s. Each item has id, name, description, story, category, price (illustrative), image, an optional second image, ingredients, dietary markers, allergens, and featured / seasonal flags.
- **`dishes.ts`:** the eight-course journey, with pairings, and the signature dish ids.
- **`experiences.ts`:** ingredient stories, kitchen principles, pairing styles, space notes, private experiences, guest steps and gallery items.
- **`journal.ts`:** articles and FAQ.
- **`images.ts`:** the registry generated by `scripts/build-images.sh`.
- **`site.ts`:** brand copy, the concept disclosure, the allergen note and the licence links.

## Technology

Vite 8, React 19, TypeScript and Tailwind CSS 4. There is no animation, UI or state library:
- **Motion:** CSS only (reveals, mask wipes, course cross-fades), and fully static under `prefers-reduced-motion`.
- **State:** one `useReducer` store.
- **Dialogs:** native `<dialog>` elements whose contents mount only while open.

## Commands

From the repository root:

```bash
pnpm install
pnpm --filter @devengine/savore dev        # http://localhost:5173/
pnpm --filter @devengine/savore lint
pnpm --filter @devengine/savore typecheck
pnpm --filter @devengine/savore build      # → apps/savore/dist (base "/")
pnpm build:pages                            # all apps with Pages base paths → dist-site/
pnpm preview:pages                          # http://localhost:4173/dev-engine-landing-pages/savore/
bash apps/savore/scripts/build-images.sh    # re-download masters, regenerate AVIF/WebP
```

## Static hosting limitations

GitHub Pages serves static files only, so nothing is booked, stored or sent, and state resets on reload. Section deep links (`#menu`, `#reservation`) work under the nested base path. `vite.config.ts` resolves `/<repo>/savore/`, preloads the latin Cormorant Garamond face, and injects absolute canonical/OG tags when the public URL is known.

## Assets & credits

- **Photography:** Unsplash License only, with each photo page checked; no Unsplash+ images. Images show no faces, logos or real restaurant names, and each dish has its own photograph. Full list in [ASSET_CREDITS.md](../../ASSET_CREDITS.md#savore).
- **Original work:** icons, ornament, favicon and the OG image (a screenshot of the page's own hero).
- **Fonts:** OFL.
