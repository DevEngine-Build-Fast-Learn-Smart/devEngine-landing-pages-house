# Reference audit

Initial audit of the nine DevEngine design-research references. Each reference is a specialist input, not a site to clone.
Re-check them at the start of every new design (see the workflow in [`memory.md`](../memory.md) §5). Record per-design findings in `docs/research/<slug>.md`.

- **Date checked:** 2026-12-05
- **Method:** automated HTTP fetch of each URL's server response. JavaScript was not executed and no visual browsing was done, so client-rendered content (live previews, galleries, filters) was **not** seen. No login, paywall or bot protection was bypassed.
- **Not yet read:** none of the linked Terms, License or Pricing pages were fetched. Check them before reusing any asset or code.

## Summary

| # | Reference | Access | Primary use for DevEngine |
|---|-----------|--------|---------------------------|
| 1 | [21st.dev](https://21st.dev/) | ✅ OK | React/Tailwind component patterns |
| 2 | [Uilora on UIComet](https://launches.uicomet.com/products/uilora-bc1Uu) | ✅ OK | Product-launch positioning and listing copy structure |
| 3 | [Uilora templates](https://www.uilora.com/get-started/web/templates) | ✅ OK (partial list) | Landing-page section taxonomy and structures |
| 4 | [ForgeGUI](https://forgegui.com/create) | ✅ OK (marketing page only) | AI generation of game-style UI assets |
| 5 | [Uiverse](https://uiverse.io/) | ❌ HTTP 403 | Not audited |
| 6 | [SceneAI](https://sceneai.art/) | ✅ OK (prompts gated) | Visual directions: heroes, galleries, gradients, backgrounds |
| 7 | [Kexsio websites](https://kexsio.com/websites) | ✅ OK | Full-site template categories and preview conventions |
| 8 | [Design Spells](https://designspells.com/) | ✅ OK | Micro-interaction and motion inspiration |
| 9 | [Nicelydone screens](https://nicelydone.club/library/screens) | 🔒 Sign-in required | Not audited (only the sign-in page was visible) |

---

## 1. 21st.dev — https://21st.dev/

- **Access:** OK (HTTP 200). The server returned a markdown version of the page.
- **What it is:** a community registry of React + Tailwind components, templates, shadcn themes, shaders and gradients. Components install through the shadcn CLI or a prompt you paste into an AI coding tool.
- **Useful for:** implementation patterns for heroes, pricing, testimonials, buttons, inputs and dialogs, plus shader/gradient backgrounds.
- **Categories observed:** Components, Templates, Themes, Component libraries. Also seen: Pricing, "Generate UI with 21st AI", MCP + CLI setup.
- **Terms seen on the page:** the page says users copy a component into their project and own it. Browsing is free, with a daily cap on free copies. A membership unlocks unlimited copies and premium templates, and template authors can sell their work. **No per-component license was visible.** Check each item before reusing any code.
- **Limitations:** the JS-rendered catalog, previews and filters were not seen. Pricing and the community sub-pages were not fetched.

## 2. Uilora launch listing on UIComet — https://launches.uicomet.com/products/uilora-bc1Uu

- **Access:** OK (HTTP 200).
- **What it is:** a third-party product listing on the UIComet "Launches" aggregator. It is not Uilora's own site. It describes Uilora as a premium UI component library for Next.js and React Native, with a large component count.
- **Useful for:** how a UI product is positioned in a launch listing, with a short value proposition, category tag and outbound link. Relevant to how DevEngine designs are later described in the marketplace. It is not a source of layout patterns.
- **Observed:** header nav (Weekly trends, Sponsor, Search), category tag "Design", a "Collection" sidebar of recent launches, and a Feed footer.
- **Terms:** only UIComet's own copyright notice. No Uilora license information.
- **Limitations:** this is an aggregator's description and may not match the vendor's current terms. Images were not inspected.

## 3. Uilora web templates — https://www.uilora.com/get-started/web/templates

- **Access:** OK (HTTP 200).
- **What it is:** Uilora's catalog of "Next.js Templates & Starters". These are full landing-page templates built from Uilora components with Next.js and Tailwind.
- **Useful for:** a broad **section taxonomy**, which is a good checklist when planning a page's structure.
- **Categories observed in the sidebar:**
  - Core landing pages: Hero Sections, Complete Landing Pages, Startup Landing, SaaS Dashboards, Agency Portfolio, Auth
  - Backgrounds and visuals: Backgrounds, Gradient Packs, Blurred Backgrounds, Pattern Backgrounds, Noise Textures
  - Navigation and structure: Navbar, Footers, Mega Menus, Chat UI
  - UI components: Forms, Buttons, Cards, Toasts, File Uploads, Modals
  - Grids and layouts: Bento, Feature, Gallery and Masonry grids
  - Media: Image Galleries, Lightboxes, Video Players
  - Content blocks: Feature Sections, Testimonials, Stats, Pricing, FAQ, Timeline
  - Motion: Skeleton loaders, Parallax Scroll, Scroll Reveals, Text Animations, Magnetic Cursor, 3D Transforms
  - Special elements: Accordions, Tabs, Carousels, Badges, Avatars, Breadcrumbs, Tables
- **Template style names observed:** Awwwards, Brutalism, Chrome Liquid, Dimensions, Disordered Grid, Energy Beam, Brutal Sketch, Cartoon, Controlled Chaos, Goo, Kinetic. These suggest stylistic directions, not layouts to copy.
- **Terms:** templates are marked "Ultimate" and described as included with the Ultimate plan. All rights reserved. Terms and pricing were not fetched.
- **Limitations:** only the first items of each list appeared ("Show more" content was not loaded). Previews and code views were not visible.

## 4. ForgeGUI — https://forgegui.com/create

- **Access:** OK (HTTP 200). The URL served ForgeGUI's marketing page, not the creation tool, which is behind a login.
- **What it is:** an AI generator for game-UI assets such as thumbnails, icons, GUI sets and HUD elements, aimed at Roblox, Fortnite UEFN, Minecraft, Unity, Unreal and Blender. Features listed: reference-guided style, complete UI sets, cross-platform output, fine-grained controls and one-click export.
- **Useful for:** generating icon or illustration sets for game-themed or playful designs, but only after the licence is checked.
- **Terms seen in the FAQ (vendor summary, not the full ToS):**
  - Generated assets are described as belonging to the user, with full commercial-use rights.
  - **Free-tier generations may be published to ForgeGUI's public catalog**, where anyone can view, download and index them. Paid generations are private by default.
  - A public free-tier asset is not exclusive to DevEngine. Avoid free-tier output for commercial templates, or opt out first.
- **Limitations:** the Community Gallery is JS-rendered and was not seen. The tool UI and Terms of Service were not read.

## 5. Uiverse — https://uiverse.io/

- **Access:** ❌ **Blocked (HTTP 403 Forbidden)** for the automated fetch. No content was retrieved.
- **Not audited.** Its intended use from the project brief (community UI elements in HTML/CSS, Tailwind, React and Figma) is **unverified** by this audit.
- **Next step:** view it in a normal browser during a design task. Before reusing anything, confirm the license of the specific element.

## 6. SceneAI — https://sceneai.art/

- **Access:** OK (HTTP 200). The prompt contents are gated.
- **What it is:** a paid library of AI prompts for UI sections and animated landing pages, gradients and backgrounds.
- **Useful for:** a quick survey of current visual directions. Observed entry titles include liquid hover effects, particle image warps, curved and 3D image galleries, an infinite coverflow carousel, a 3D image ring, "liquid glass" carousels and many named hero sections. A "Premium Animated Backgrounds" set was also listed.
- **Navigation observed:** Sections & Landing Pages, Gradients, Backgrounds, Pricing, Affiliate, Contact. Login and "Get All Access" buttons. The footer links to a License Agreement, Terms, Refund Policy and Privacy.
- **Terms:** no per-item license on the page. The License Agreement exists but was not read. **Prompt text is proprietary. Don't copy it.** Extract only abstract visual principles.
- **Limitations:** prompt text, previews and the gradients/backgrounds sub-pages were not seen.

## 7. Kexsio websites — https://kexsio.com/websites

- **Access:** OK (HTTP 200).
- **What it is:** a community gallery of "prebuilt websites" with full source downloads. Each card has Code and Open actions, and many demos are hosted on external vercel.app domains.
- **Useful for:** **category taxonomy** and how finished templates are previewed and labelled (name, category, stack).
- **Categories observed:** Portfolio, Agency, E-commerce, Food & Drink, Travel, Health & Medical, Finance & Crypto, 3D & Interactive, Cleaning, Dashboard, Architecture. Sort options: Newest, Trending, Most downloaded, Most liked. Other sections: Components, Templates, SVGs, Mobile, Prompts.
- **Stack labels observed on cards:** Next.js + Tailwind, HTML/CSS/JS, React + Three.js, React + R3F, Next.js + GSAP, React + Vite + Tailwind. These are a useful signal of which stacks are common for each category (e.g. R3F for 3D product stores).
- **Terms:** **no license or terms text was visible.** Items are community-shared, with "Shared by" credits. Don't reuse downloaded code without a clear license.
- **Limitations:** cards may be partly client-rendered. The Code and Open targets were not opened.

## 8. Design Spells — https://designspells.com/

- **Access:** OK (HTTP 200).
- **What it is:** a curated collection of "design details that feel like magic". Each "spell" is a micro-interaction or easter egg from a real product.
- **Useful for:** motion and interaction research. Recent entries cover swipe-and-hold history gestures, morphing UI elements, sheet transitions, skeuomorphic tear-off calendars, hidden mini-games, 404-page easter eggs and seasonal easter eggs.
- **Tag filters observed:** Mobile, Desktop, Interaction, Easter Egg, Skeuomorphic, Fun, Apple, Animation, 404, Motion, Occasion, Unique, Dynamic Island, Beautiful, Button, Tablet, Confetti, Transition, 3D.
- **Terms:** no license text. Entries show other companies' product features. Use them as **interaction-principle** inspiration only, never as branded assets.
- **Limitations:** the spell detail pages, which probably hold the video demos, were not fetched.

## 9. Nicelydone screens — https://nicelydone.club/library/screens

- **Access:** 🔒 **Sign-in required.** The URL served a sign-in screen ("Continue with Google" / "Continue with email"). Authentication was not attempted or bypassed.
- **Self-description (from the sign-in page):** a curated design-research library of real SaaS screens, UI components and user flows.
- **Not audited.** The library content, categories and terms (`/legals`) were not seen.
- **Next step:** if a specific product-UI pattern is essential, ask the owner for screenshots or use publicly accessible previews.

---

## Cross-cutting licensing notes

1. **None of the readable pages showed a per-item license.** Treat every component, template, prompt and asset as **all rights reserved** until its specific license is checked.
2. Paid or member libraries (21st.dev premium, Uilora Ultimate, SceneAI) may limit redistribution. DevEngine *sells source code*, so reusing their code inside a DevEngine template could breach their terms even with a valid membership. **Default: translate principles into original code.**
3. AI-generated assets (ForgeGUI) need a check of the generator's terms *and* whether the output was published publicly.
4. Record anything third-party that is used in `ASSET_CREDITS.md` and the app's README, with its source URL and license.
