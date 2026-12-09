# NOTEFORM (Design #018): Design Research

Fetched on 2026-12-09 with WebFetch (text extraction, so no screenshots or rendered motion), with WebSearch as a supplement. No logins were attempted and no blocks were bypassed. Everything below is an abstract pattern. No layout, copy, asset or code is copied.

## 1. Access summary

| # | URL | Status observed | Notes |
|---|---|---|---|
| A1 | https://21st.dev/ | Readable | Component category index |
| A2 | https://launches.uicomet.com (Uilora listing) | Readable | Listing page only |
| A3 | https://www.uilora.com/get-started/web/templates | Readable | Template style families |
| A4 | https://forgegui.com/create | Readable | AI game-asset generator; barely relevant |
| A5 | https://uiverse.io/ | **403 Forbidden** | Not observed |
| A6 | https://sceneai.art/ | Readable | Prompt library (rings, coverflow, curved galleries) |
| A7 | https://kexsio.com/websites | Readable | Showcase categories, GSAP/R3F tags |
| A8 | https://designspells.com/ | Readable | Tear-off calendar, sheet transitions |
| A9 | https://nicelydone.club/library/screens | **Sign-in wall**, not bypassed | Not observed |
| B1 | https://papier.com | Readable; `/us/notebooks` 404, `/us/notebooks-journals` readable | Listing + mega-menu |
| B2 | https://moleskine.com | Readable (images all one placeholder) | Listing and menu |
| B3 | https://papersmiths.co.uk | Readable | Home, menu, gift sets |
| B4 | https://appointed.co | Home readable; product page **429** (not retried) | Home only |
| B5 | https://ugmonk.com | Readable (truncated) | Home, specs, bundles |
| B6 | https://presentandcorrect.com | Readable but sparse (filenames only) | Menu |
| B7 | https://midori-japan.co.jp | Readable (JP) | Category tiles |
| B8 | https://papertree.com | **301 to papertree.co.uk** — a paper-flower and craft shop, not a stationery brand | Category tiles |

## 2. Reference uniqueness matrix (what was actually built)

| Reference | Unique characteristic observed | Design lesson | Original NOTEFORM application |
|---|---|---|---|
| 21st.dev | Large block taxonomy; dialogs, drawers and inputs are treated as first-class primitives. | A quick view or personalisation modal is a primitive: focus handling, Escape, and a short enter/exit. | One native `<dialog>` `Modal` drives quick view, set view, search, wishlist, bag, checkout and menu, with a reference-counted scroll lock and a 280 ms exit. |
| UIComet (Uilora listing) | A directory where each card has an identical metadata row. | Calm, identical rows make many items easy to compare. | Every card reads in a fixed order: collection (mono) · name · type · "from" price · colour dots with a text count · "Adds: A5 · Lined · Lavender cover" so the default configuration is visible before adding. |
| Uilora templates | Templates committed to one style family (Kinetic, Brutal Sketch, …). | Commit to one idea; use kinetic type sparingly. | One idea — **ruled paper**: faint rules and a coral margin line behind the hero, folder-tab filters, ruled set lists, tape and pinned "Fig." photo cards. The headline rises line by line inside masks, once. |
| ForgeGUI /create | Reference-guided style "locks in colours, borders". | Lock a small token set and apply it everywhere. | Tokens: paper `#FCFBF8`, ink `#26272C`, one coral rule (decorative) with a text-safe coral ink `#A4473A`, and four pastel "sheets" (lavender, butter, peach, sage) that colour-code the four collections. |
| Uiverse | 403. Not observed. | None. | None. |
| SceneAI | 3D rings, coverflow and curved galleries. | Paper should feel like paper — a wipe or lift, not 3D spectacle. | Image reveals are a top-down `clip-path` wipe (workspace photos) and a slight rise; no 3D or coverflow. |
| Kexsio /websites | E-commerce and interior showcases with restrained GSAP scroll reveals. | Restrained scroll reveals over heavy 3D. | CSS-only staggered `[data-reveal]` (visible by default, only below-the-fold items are armed) and one scroll-timeline drift on the butter sheet inside `@supports`. No animation library. |
| Design Spells | Skeuomorphic tear-off calendar; sheets that rise. | One tactile micro-interaction beats many generic ones. | The hero "peel": a ruled paper sheet above the hero photo peels away to the corner on load (LCP-safe — the photo itself is never hidden). The newsletter success shows a rotating "stamp". The ruling preview flips like a page when changed. |
| Nicelydone | Sign-in wall. Not observed. | None. | None. |

## 3. Motion notes

`memory.md` has **no dedicated animation-reference section**. Motion guidance was taken from §3 (CSS first, no library unless needed), the reference list (21st.dev, SceneAI, Design Spells) and lessons from earlier projects (LCP-safe overlays, reveal visible by default). What shipped, all disabled under `prefers-reduced-motion`:

- Hero: masked line-by-line headline, butter highlight "written in" under *here.*, sheets and pinned cards settle in, paper peel above the photo.
- Scroll: staggered reveals (`--i`), top-down wipe on workspace photos, butter-sheet drift via `animation-timeline: scroll()` (progressive enhancement).
- Commerce: grid re-animates on filter change, card photo swaps to a second frame on hover (fine pointers only), bag badge pulse, ruling page flip, cover-text fade, dialog pop and drawer slide with exit animations.

## 4. Stationery research (B1–B8) — patterns adopted

- **Three independent axes** (Papier, Moleskine): format, ruling and cover colour are separate radio groups with visible text; planners add a **layout** axis (Weekly / Daily / Monthly / Undated) and pens an **ink** axis.
- **Interior preview is the gap** (no listing showed interiors): NOTEFORM draws a live CSS page preview for Lined / Dot Grid / Grid / Blank beside the ruling choice.
- **Variant hints on the card** (Papier): colour dots plus "5 colours" text, and the default configuration line.
- **Hover image swap** (Midori `_hover` tiles): each card has a second photograph that fades in on hover.
- **Category tiles with live counts** (Paper Tree): four folder-tabbed tiles, "01 · 4 items", that filter the grid.
- **Personalisation preview** (Papier/Appointed show monogram lines; editors weren't visible): 14-character limit, allowed-character pattern with an error, live counter, reset, flat cover preview with a debossed look — labelled "Preview" and "A visual preview only — no personalised item is made". The text is stored on the bag line and survives editing.
- **Sets** (Papersmiths, Appointed, Ugmonk): three curated sets whose price is computed from the items' default configurations and labelled "Combined sample price" — no discount is implied (Ugmonk's broken "Save $-89" was the warning).
- **Not adopted:** planner quizzes, region/currency gates, free-shipping progress bars, quantity tiers — too much for a compact one-page concept.

## 5. Photography strategy

- Real Unsplash photographs only (no AI images), 38 frames, encoded to AVIF + WebP at 2–3 widths.
- Each product has two frames that match its category (notebooks show notebooks, pens show pens, etc.). Alt text describes the photograph, not the fictional product. The UI states "Representative photography — not the actual NOTEFORM product or cover colour."
- Contact-sheet and full-size checks for brand marks removed six frames (a branded ring planner, a pen with a maker's name, and notebook/pad/box logos). WEEKFORM's copy was changed from a ring planner to a sewn planner so the product matches its new photos; THE CREATIVE SET's contents were changed to clips, colour pencils and a paper bow for the same reason.

## 6. Name check (quick web searches, not legal advice)

| Name | Finding | Decision |
|---|---|---|
| NOTEFORM | No stationery brand found; unrelated software uses similar names. | Kept (fictional demo). |
| FIELD NOTES | Real stationery brand. | Renamed **POCKET TRIO**. |
| COLOR STUDY | Existing paper-goods product lines. | Renamed **TONE STUDY**. |
| PAPER CLIP | Existing stationery brands. | Renamed **CLIP FORM**. |
| STUDIO PEN | Close to a UK pen distributor. | Renamed **DRAFT PEN**. |
| THE DAILY, DOTFORM, STILL PAGES, WEEKFORM, DAYLINE, THE DESK EDIT, INKLINE, DESKFORM, SOFT MAT, THE CREATIVE SET | Nothing found, or generic descriptors. | Kept. |

The four replacement names were **not** searched. No trademark database (USPTO, EUIPO, UKIPO) was searched.

## 7. Limitations

- Text extraction only; photography and motion on reference sites were inferred, not seen. Moleskine images were placeholders and Present & Correct returned filenames only.
- Appointed's product page returned 429; Papier `/us/notebooks` returned 404; papertree.com redirects to a craft shop.
- uiverse.io (403) and nicelydone (sign-in) could not be observed.
- No product detail pages were read for Papier, Moleskine or Ugmonk, so their personalisation editors remain unverified.
