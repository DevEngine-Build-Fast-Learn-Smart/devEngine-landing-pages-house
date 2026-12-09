# core_info.md — How DevEngine designs get their images, motion and components

This is the practical playbook behind the DevEngine landing pages, most recently **#017 ROAST & RITUAL**. It is for any developer or AI agent continuing this work. It explains how to:

- find and process real photography;
- build the motion system;
- assemble the shared components.

Read root `CLAUDE.md` and `memory.md` first. They hold the non-negotiable rules: GitHub Pages hosting, the licence notice, originality, and asking before committing. This file explains the **how**.

Reference implementation for everything below: `apps/roast-and-ritual/`.

---

## 1. Image pipeline: finding, checking and shipping beautiful photos

### 1.1 Rules (read before searching)

| Rule | Why |
|---|---|
| **Real photography only.** No AI images, CSS-drawn products or vector stand-ins, unless the brief asks for illustration. | Briefs require it, and real photos look premium. |
| **Free licence only.** Unsplash (free, not Unsplash+), Pexels, Wikimedia Commons (CC0 / CC BY / CC BY-SA) or Openverse. | Commercially usable. Record every licence. |
| **No visible brands.** Reject logos on bags, mugs, bottles and glassware (for example "HARIO" printed on a server), and watermarks. | We sell fictional brands, and a real brand in shot is a trademark problem. |
| **Never imply the photo is the fictional product.** Alt text describes the photo ("An open pouch of roasted beans"), not "HOUSE NO. 01 bag". Quick view says "Illustrative photography". | Honesty rule in every brief. |
| **Never paste our labels onto third-party packaging.** | Misleading and a licence risk. |
| **Prefer uploads from before 2024** on stock sites. | This reduces the chance of AI-generated images being passed off as photos. |
| **Credit every image** in `ASSET_CREDITS.md` (`## <slug>` section), with photographer, link and licence. | Required. |
| **Commercial caveat.** The Unsplash and Pexels licences forbid reselling photos unmodified. See the caveat in `ASSET_CREDITS.md`. | Matters before the template is sold. |

### 1.2 Step 1: plan the shot list

Before searching, list every image slot with its **role, crop and mood**. Example from ROAST & RITUAL:

| Slot type | Count | Crop | Notes |
|---|---|---|---|
| Hero | 1 | Landscape 2400×1500 | Dark, moody, one clear subject on the right, so the headline has room on the left |
| Editorial / story | 2–4 | Portrait 3:4 | Hands, people, atmosphere |
| Collection tiles | 3 | Portrait 3:4 | One clear idea per collection |
| Feature sections (brew guides…) | 4 | Portrait 3:4 | One per tab |
| Products | 1–2 per product | Portrait 4:5 | Second image for the quick-view gallery |

Keep one **consistent mood** across all of them: warm light, similar colour temperature, and no clashing flat-white studio shots next to dark ones unless that is deliberate.

### 1.3 Step 2: search in bulk and build contact sheets

Do not pick images one at a time. Run many queries, download small thumbnails and look at **contact sheets** (grids of numbered thumbnails), then choose.

Unsplash has an unauthenticated JSON endpoint used by its own site: `https://unsplash.com/napi/search/photos?query=...&per_page=30`.

- **Use `curl`, not Python `urllib`.** urllib gets HTTP 403; curl works.
- **Skip premium results** (`premium`/`plus` true or a `plus.unsplash.com` URL). They are not free.

Keep the helper in the session scratchpad, **not** in the repo:

```python
# search.py — usage: put {"slot": "search query", ...} in queries.json, run: python3 search.py
import json, os, subprocess, urllib.parse, concurrent.futures as cf
from PIL import Image, ImageDraw                      # pip install pillow
get = lambda url: subprocess.run(["curl", "-sfL", "-m", "40", url], capture_output=True, check=True).stdout
queries = json.load(open('queries.json'))
meta = json.load(open('meta.json')) if os.path.exists('meta.json') else {}
os.makedirs('thumbs', exist_ok=True); sheets = {}
for slot, q in queries.items():
    data = json.loads(get('https://unsplash.com/napi/search/photos?' + urllib.parse.urlencode({'query': q, 'per_page': 30})))
    picks = []
    for r in data['results']:
        if r.get('premium') or r.get('plus') or 'plus.unsplash.com' in r['urls']['raw']: continue
        pid = r['urls']['raw'].split('/')[-1].split('?')[0]          # e.g. photo-1664142638093-9a78da96c425
        meta[pid] = {'slug': r.get('slug') or r['id'], 'user': r['user']['name'], 'username': r['user']['username'],
                     'w': r['width'], 'h': r['height'], 'raw': r['urls']['raw'].split('?')[0]}
        picks.append(pid)
        if len(picks) == 12: break
    sheets[slot] = picks
def dl(pid):
    p = f'thumbs/{pid}.jpg'
    if not os.path.exists(p): open(p, 'wb').write(get(meta[pid]['raw'] + '?w=420&q=70&fm=jpg'))
with cf.ThreadPoolExecutor(12) as ex: list(ex.map(dl, [p for v in sheets.values() for p in v]))
json.dump(meta, open('meta.json', 'w'))                          # keep: it holds the credit data
for slot, picks in sheets.items():                                # one numbered contact sheet per slot
    W = 320; sheet = Image.new('RGB', (4 * W, ((len(picks) + 3) // 4) * (W + 22)), 'white'); d = ImageDraw.Draw(sheet)
    for i, pid in enumerate(picks):
        im = Image.open(f'thumbs/{pid}.jpg'); im.thumbnail((W, W)); x, y = (i % 4) * W, (i // 4) * (W + 22)
        sheet.paste(im, (x, y)); d.text((x + 4, y + W + 4), f'{i} {pid[6:]} {meta[pid]["w"]}x{meta[pid]["h"]}', fill='black')
    sheet.save(f'sheet-{slot}.jpg', quality=80)
```

Then **look at every sheet** (an agent can open the images), choose by index, and note the photo ids.

Query tips:
- Write concrete queries: "ceramic coffee dripper", "espresso dark moody", "hands holding latte".
- Add mood words ("dark", "minimal", "window light").
- Run 2–3 variants per slot.

### 1.4 Step 3: crop, check at full size, then reject

1. Request the master **already cropped** through the imgix parameters on `images.unsplash.com`:
   `https://images.unsplash.com/<photo-id>?w=1200&h=1500&fit=crop&crop=entropy&q=86&fm=jpg`
   (`crop=entropy` keeps the most detailed region.)
2. Build a **labelled contact sheet of the final crops** (all slots on one image, each labelled with its key).
3. **Zoom into risky areas at 100 %**: glassware, bags, mugs and machines. Small printed logos (such as HARIO on a carafe) are invisible in thumbnails but obvious at full size.
4. Reject and replace:
   - anything branded or watermarked;
   - near-duplicates, because two products must not look identical;
   - anything off-mood or looking AI-generated (waxy textures, warped text, impossible hands).
5. Write **alt text by looking at each final crop**, never from the search query.

### 1.5 Step 4: encode responsive AVIF + WebP (per app)

Each app has `scripts/build-images.sh`, run with `pnpm --filter @devengine/<slug> build:images`. Copy it from `apps/roast-and-ritual/scripts/build-images.sh` and edit the `SOURCES` list. It needs macOS `sips` plus `cwebp` and `avifenc` (`brew install webp libavif`).

What it does:
- Downloads masters to `.image-cache/` (git-ignored).
- Converts them to sRGB.
- Writes `public/images/<path>-<width>.avif` and `.webp`, then generates `public/og-image.jpg` (1200×630) from the hero.
- Writes `.image-cache/manifest.csv` with each image's key, path and size.

Width sets used:

| Type | Widths |
|---|---|
| Hero | `960 1600 2400` |
| Editorial | `640 1024 1600` |
| Products | `480 960` |

Encoding settings:
- WebP: `cwebp -q 74 -m 6`.
- AVIF: `avifenc -q 56 -s 5`.

The total for 36 photos was about 10 MB on disk. Each visitor downloads only one size per image.

### 1.6 Step 5: wire it into the app

1. **`src/data/images.ts`**, generated from `manifest.csv`. Match widths exactly per file stem, because a loose glob makes `hero-*` also match `hero-pour-*`.
   ```ts
   export type ImageAsset = { src: string; widths: number[]; width: number; height: number; alt: string; focus?: string }
   export const images = {
     hero: { src: 'images/editorial/hero', widths: [960, 1600, 2400], width: 2400, height: 1500, alt: 'A glass of espresso…' },
   } satisfies Record<string, ImageAsset>
   ```
2. **`src/components/Picture.tsx`** renders `<picture>` with an AVIF `srcset`, then WebP, then an `<img>` fallback.
   - Paths go through `import.meta.env.BASE_URL`, so they work under the GitHub Pages sub-path.
   - It supports `priority` (eager loading, `fetchPriority="high"`) and `decorative` (empty alt).
3. **Hero preload.** In `vite.config.ts`, the `heroPreload` plugin injects `<link rel="preload" as="image" imagesrcset=… imagesizes=…>` with the **same** `sizes` as the hero `<Picture>`.
4. **Credits.** Generate the `ASSET_CREDITS.md` table rows from `meta.json` (photographer name, profile link, photo link, licence).

### 1.7 Other good sources (used in earlier designs)

- **Wikimedia Commons** (`commons.wikimedia.org`): many CC0 Unsplash re-uploads. Record each licence; CC BY and CC BY-SA require attribution.
- **Openverse** (`openverse.org`): searches across CC sources.
- **Pexels**: free licence, with the same resale caveat as Unsplash.

---

## 2. Motion system (CSS-first, no animation library)

Policy (from `memory.md` §3):
- Use CSS transitions and animations first.
- Add Motion or GSAP only if it materially improves the result. No app uses one yet.
- **Every** motion is switched off under `prefers-reduced-motion: reduce`.

All recipes are in `apps/roast-and-ritual/src/styles/index.css`, in the Motion section at the bottom.

### 2.1 LCP-safe hero entrance (most important rule)

**Never hide the hero image** (the LCP element) with opacity or clip-path. Animate an **overlay above it** instead:

```css
.hero__veil { position: absolute; inset: 0; background: var(--espresso); transform-origin: right; transform: scaleX(0); }
@media (prefers-reduced-motion: no-preference) {
  .hero__veil { animation: veil-lift 1.1s var(--ease) 0.05s both; }   /* covers, then lifts off the photo */
  .hero__rise { animation: rise 0.9s var(--ease) both; }               /* text lines, staggered */
}
@keyframes veil-lift { from { transform: scaleX(1); } to { transform: scaleX(0); } }
@keyframes rise { from { opacity: 0; transform: translateY(22px); } }
```

Stagger the text with inline `style={{ animationDelay: '120ms' }}`: eyebrow, then headline line 1, line 2, lede, CTAs and side card, spaced 60–460 ms apart.

### 2.2 Scroll reveal (content is visible by default)

`src/hooks/useReveal.ts` uses an IntersectionObserver.
- It **only arms** `[data-reveal]` elements that are *below the fold*, adding `is-armed` and then `is-revealed`.
- Without JavaScript, without IntersectionObserver or under reduced motion, nothing is ever hidden.
- Stagger siblings with a CSS variable: `style={{ '--i': index }}`.

```css
[data-reveal].is-armed { opacity: 0; transform: translateY(26px);
  transition: opacity .8s var(--ease), transform .8s var(--ease); transition-delay: calc(var(--i, 0) * 90ms); }
[data-reveal].is-armed.is-revealed { opacity: 1; transform: none; }
```

### 2.3 Scroll-linked parallax (progressive enhancement)

Use this only inside `@supports`, so unsupported browsers simply get static images:

```css
@supports (animation-timeline: scroll()) {
  .hero__img img { animation: drift linear both; animation-timeline: scroll(root); animation-range: 0 100vh; }
  .story__img--inset { animation: float-up linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
}
```

### 2.4 Micro-interactions (the "Design Spells" layer)

| Detail | How |
|---|---|
| Nav underline | `::after` with `scaleX(0)` growing to `1`, with `transform-origin` switching from right to left on hover |
| Button lift | `transform: translateY(-2px)` on hover |
| Card photo zoom | `img { transition: transform .8s }` and `.card:hover img { scale 1.045 }` |
| Quick-view button | Hidden and lifted only on `(hover: hover) and (pointer: fine)`, always visible on touch and keyboard focus |
| Tab underline | `::after` with `scaleX` 0→1 on `[aria-selected=true]` |
| Bag badge pulse | Render the badge with `key={bumpCounter}`, so it re-mounts and replays a `bump` keyframe on every add |
| Grid re-animation on filter | `key={filter}` on the grid, plus a `[data-filtered]` attribute that turns on a card `rise` animation |
| Dialog in/out | `.dialog[open] { animation: pop-in }` and `.dialog.is-closing { animation: pop-out }` |
| Drawer in/out | `drawer-in` / `drawer-out` (`translateX(100%)`); `-left` variants for the mobile menu |

### 2.5 Shared timing

```css
--ease: cubic-bezier(0.22, 0.75, 0.2, 1);   /* one easing curve everywhere = coherent feel */
```

| Motion | Duration |
|---|---|
| Entrances | 0.6–0.9 s |
| Hovers | 0.2–0.35 s |
| Exits | 0.28 s, which must match `EXIT_MS` in `Modal.tsx` |

---

## 3. Component architecture (one-page storefront pattern)

There are no routes: one page with section anchors, and every shopping flow in overlays.

```
src/
  main.tsx                 font imports (@fontsource) + styles
  App.tsx                  ShopProvider → Header, <main> sections, Footer, all overlays, live-region Announcer
  data/
    catalog.ts             typed products, collections, options with per-option prices, helpers (formatBDT, fromPrice…)
    content.ts             principles, FAQ, nav links
    images.ts              generated ImageAsset map
    site.ts                licence config (name, purchaseUrl, contactUrl) — never invent contact details
  lib/shop.tsx             context: cart, wishlist, dialog union, filters, announcer, localStorage persistence
  hooks/useReveal.ts       scroll reveal ·  hooks/useLatest.ts  keeps dialog content during exit animation
  components/              Modal, Picture, Icon (+ original brand mark), Header, ProductCard, RoastMeter, LicenceNotice
  sections/                Hero, Collections, Shop, Brew, Story, Footer (newsletter + FAQ + licence)
  overlays/                QuickView, Drawers (Menu/Search/Wishlist/Bag), Checkout
```

### 3.1 Key building blocks

- **`Modal.tsx`** is built on the native `<dialog>` with `showModal()`.
  - The browser gives focus trapping, Escape and an inert page for free.
  - Clicking the backdrop closes it.
  - It adds the `is-closing` class for the exit animation.
  - The scroll lock is **reference-counted**, so quick view → bag does not unlock scrolling.
  - The same component is used for centred dialogs and drawers (the `drawer` class).
- **Dialog state** is one union in context: `{type:'quick', id} | {type:'search'} | … | null`. Only one overlay is open at a time, and switching between them is a single `open(...)` call.
- **Cart:**
  - Each line is keyed by `id + option + variant` (for example pack + grind).
  - Store **only** the id, option and quantity; prices are read from the catalogue every time.
  - Validate stored data on load, because localStorage can contain stale or edited data.
  - Use versioned storage keys (`<slug>:bag:v1`).
- **Quick view acts as the product page.** It has the gallery and thumbnails, radio option groups (`fieldset`/`legend`), a live price, a quantity stepper, add-to-bag and wishlist.
  - Put the body in a child component with `key={product.id}` so its state resets per product.
- **Checkout:**
  - Validated fields, with the first invalid field focused.
  - A `useRef` busy flag plus a disabled button to prevent duplicate submits.
  - A demo reference from a module-level helper (no `Math.random` inside render, because the React Compiler lint flags it).
  - A clear "no real order, payment or delivery" notice.
  - **Never** card number, OTP or PIN fields.
- **Search** uses `type="text" inputMode="search"` inside dialogs, because `type="search"` swallows the first Escape.
- **Announcer:** one `role="status"` toast region for "Added to bag" and "Saved to wishlist".

### 3.2 Accessibility checklist used every time

- **Contrast:** AA for all text. Check accent colours; make a darker "ink" variant of the accent for small text on light backgrounds.
- **Not colour alone:** the roast meter and stock states always have a text label.
- **Label in Name:** an icon button with visible text needs an `aria-label` that **starts with** that text. Avoid `sr-only` spans inside buttons, because Chrome inserts a space.
- **Tabs:** `role="tablist"`/`tab`/`tabpanel`, arrow, Home and End keys, and roving `tabIndex`.
- **Filter chips:** use `aria-pressed`, with the result count in `aria-live="polite"`.
- **Skip link and deep links:**
  - Add a skip link.
  - Scroll to the initial `#hash` once after render with `behavior: 'instant'`.
  - Use `scroll-padding-top` for the fixed header.

### 3.3 CSS gotcha

Component classes written outside a Tailwind layer **beat** Tailwind utilities. For example, `.icon-btn { display: inline-grid }` overrides `lg:hidden`. Hide such elements with a component media query instead.

---

## 4. Verification routine (fast)

1. Run `pnpm --filter @devengine/<slug> lint` and `typecheck`.
2. Do a Pages-mode build to check the base path:
   ```bash
   cd apps/<slug>
   GITHUB_PAGES=true GITHUB_REPOSITORY=DevEngine-Build-Fast-Learn-Smart/devEngine-landing-pages-house pnpm build
   GITHUB_PAGES=true GITHUB_REPOSITORY=DevEngine-Build-Fast-Learn-Smart/devEngine-landing-pages-house pnpm preview
   ```
3. Run a smoke test with **playwright-core + the system Google Chrome**, installed in the scratchpad, never in the repo: `npm i playwright-core` and launch with `executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'`.
   - Scripted checks: filters, quick-view price change, add to bag, bag totals, checkout validation and duplicate submit, search, wishlist persistence, tabs, deep link, mobile overflow (`scrollWidth - innerWidth <= 0`).
   - Also capture console errors and HTTP ≥ 400 responses.
4. Screenshot desktop (1440×900) and mobile (390×844), then **look at them**.
   - Element screenshots also capture `position: fixed` elements (header, skip link) mid-page. That is a stitching artifact, not a bug.
5. Update the docs: app README, `docs/research/<slug>.md`, `ASSET_CREDITS.md`, the `memory.md` project record, and the root README table and count.
6. **Ask the owner before committing or pushing.**

---

## 5. Starting a new design: quick recipe

1. `pnpm new:app <slug> "<NAME>"`.
2. Copy `Modal.tsx`, `Picture.tsx`, `useLatest.ts`, `useReveal.ts`, `vite.config.ts` and `scripts/build-images.sh` from `apps/roast-and-ritual/`.
3. In `vite.config.ts`, rename the plugins and update the font regex and hero preload paths.
4. Research the references and write the uniqueness matrix.
5. Choose the palette (check contrast), fonts (`@fontsource`) and an original mark.
6. Plan the shot list, then search, check the contact sheets, crop, check at 100 %, encode and generate `images.ts`.
7. Write the data first (`catalog.ts`, `content.ts`), then the state (`lib/shop.tsx`), sections, overlays and CSS.
8. Verify (section 4), document and ask before committing.
