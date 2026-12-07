# FORME LIVING — research & art direction

> Design #013 · Slug: `forme-living` · App: [apps/forme-living](../../apps/forme-living/) · Reviewed: 2026-12-07 · Fictional contemporary furniture, lighting & home decor e-commerce concept.

## 1. Brief

- **Business / category:** Contemporary Furniture, Interior Lifestyle, Lighting, Storage & Home Decor (`FORME LIVING` — “Make Space for Better Living.”).
- **Audience:** Apartment residents, homeowners, interior design enthusiasts, couples furnishing spaces, and architects/designers looking for calm, well-proportioned pieces.
- **User problem:** Buying furniture online carries high uncertainty around physical dimensions, room fit, proportion in real daylight, material finish, and coordination across a room.
- **Primary conversion actions:** Explore by room/category/material, verify room footprint via the Room Fit Checker & 2D Room Planner, compare up to three pieces, and test the demonstration bag and simulated checkout.
- **Brand personality:** Architectural, warm, minimal, refined, tactile, timeless.

## 2. Research sweep

Date checked: 2026-12-07

### A. DevEngine reference library

| # | Reference | Access | Observations applied to FORME LIVING |
|---|---|---|---|
| 1 | [21st.dev](https://21st.dev/) | Readable (per repo audit) | Composable React/Tailwind editorial blocks and restrained interactive drawers. |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | Readable | Clear positioning hierarchy without aggressive sales banners. |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | Readable | Asymmetric feature splits, mega-menus, and editorial lookbook pacing. |
| 4 | [ForgeGUI](https://forgegui.com/create) | Readable | Game-UI asset tool; not applicable to architectural furniture. |
| 5 | [Uiverse](https://uiverse.io/) | HTTP 403 | Blocked; no snippets or styles reused. |
| 6 | [SceneAI](https://sceneai.art/) | Readable (prompts gated) | Light-first editorial visual direction; no prompt text copied. |
| 7 | [Kexsio websites](https://kexsio.com/websites) | Readable | Architecture & e-commerce taxonomy signals only. |
| 8 | [Design Spells](https://designspells.com/) | Readable | Tactile swatch transitions, subtle drawer easing, and restrained focus cues. |
| 9 | [Nicelydone screens](https://nicelydone.club/library/screens) | Sign-in required | Not bypassed; not audited. |

### B. Furniture brands & Baymard furniture UX research (via search synthesis, 2026-12-07)

- **Baymard Institute (Houseware & Furnishings / Furniture & Home Decor Quantitative UX Insights 2026):**
  1. **Dimensions & scale:** Text-only measurements (`W × H × D`) cause high abandonment because shoppers struggle to map numbers to physical parts (e.g. seat height vs. back height). Dedicated orthographic **Dimensions diagrams** with clear callout lines + **in-scale room imagery** eliminate guesswork.
  2. **Deprioritize gimmicky AR over solid 2D spatial tools:** Shoppers rely first on reliable specs, visual diagrams, and simple spatial checks rather than heavy AR camera setups.
  3. **Category-specific filters & comparison:** Furniture filters need upholstery/material, width range, seating capacity, mounting type, and style facets; comparison views need aligned attributes and a "show differences only" toggle.
  4. **Delivery & assembly transparency:** Showing illustrative delivery tier, package vs. assembled dimensions, and assembly notes right near the buy box lowers purchase anxiety.
- **Scandinavian & Modern Furniture Brands (Muuto, Ferm Living, HAY, Article, West Elm, IKEA, DWR, CB2, Crate & Barrel):**
  - Dual-path discovery combining **categorical shopping** (Sofas, Tables, Bedroom, Lighting, Storage, Decor) with **spatial/room storytelling** (Living Room, Dining Room, Bedroom, Home Office, Reading Corner) and **material libraries** (Oak, Walnut, Linen, Bouclé, Travertine-inspired stone, Metal, Ceramic).
  - Real-time finish/upholstery switching with named swatches and neutral, non-promotional care descriptions.

## 3. Original FORME LIVING design decisions

- **Art direction (“Architectural warmth in daylight”):** Warm Limestone (`#E9E3D9`), Soft Ivory (`#F8F6F1`), Porcelain White (`#FFFFFF`), Natural Sand (`#D6CBBE`), and Charcoal Ink (`#292B27`), paired with Deep Forest (`#465548`), Muted Sage (`#A5AC99`), Terracotta (`#B9755C`), Oak (`#B28A61`), and Walnut (`#72523D`). Text-safe dark ink tokens ensure WCAG 2.2 AA contrast everywhere.
- **Typography:** Cormorant Garamond Variable (roman + italic) for architectural editorial display titles, Manrope Variable for interface headings, DM Sans Variable for body copy, and IBM Plex Mono for exact centimeter dimensions (`220 × 94 × 82 cm`) and technical labels.
- **Signature furniture features & architectural motion language:**
  1. **Orthographic SVG Dimension Diagrams (`DimensionDiagram.tsx`)** + separate assembled vs. packaged sample dimensions on every PDP, with subtle drafting stroke-draw entry (`blueprint-stroke`).
  2. **Interactive Room Fit Checker** directly on furniture PDPs: user enters room width/depth + clearance margin, toggles 90° rotation, and views live top-down SVG footprint + text fit status (explicitly noting doorways/stairs/delivery paths must be measured separately).
  3. **2D Interactive Room Planner (`/room-planner`):** Room type presets, custom room dimensions in cm, floor tone selector, catalog furniture picker, proportional 2D footprints with pointer drag + nudge buttons (touch & keyboard accessible!), 90° rotation, interactive dashed selection ring (`planner-selected-box`), real-time overlap and boundary warnings, local persistence (`forme-living:planner`), and one-click add-room-to-bag.
  4. **Dynamic Furniture SVG Illustrations (`FurnitureArt.tsx`) + Architectural Motion System (`index.css`, `useReveal.ts`):** Every product finish/upholstery swatch smoothly morphs SVG elevation geometry colors (`transition: fill 0.36s, stroke 0.36s`), lighting pieces breathe warm 2700K diffusers (`lamp-aura`), below-the-fold sections stagger grid cards progressively without delaying LCP, CSS `scroll()` / `view()` timelines drive a slim top reading datum rail and architectural interior parallax/window-open frames, the right-edge Bag drawer slides cleanly (`drawer-in`/`drawer-out`), and `prefers-reduced-motion: reduce` disables all motion immediately.

## 4. Asset sourcing, licensing & honesty

- All editorial room, collection, lighting, and material still lifes are original unbranded DevEngine concept assets generated specifically for `FORME LIVING` (`scripts/masters/` → encoded to AVIF/WebP via `scripts/build-images.sh`). No imagery is copied from Muuto, HAY, Ferm Living, West Elm, IKEA, Article, DWR, CB2, or Crate & Barrel.
- Fonts are self-hosted via Fontsource (`SIL Open Font License 1.1`).
- No fabricated sustainability certifications, wood-origin claims, warranties, real stock, or customer reviews. Promo codes (`FORME10`, `HOME5`) and BDT (`৳`) prices are demonstration content only.
