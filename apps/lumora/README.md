# LUMORA

DevEngine landing page **#010** (`@devengine/lumora`). A premium EdTech / online-learning landing page for a **fictional** platform. It includes a working course catalogue with search, filters and sorting, four sequential learning paths, course previews with full curricula, an interactive lesson reader, a scored knowledge check and a sample-learner dashboard whose demo progress is stored in the browser.

> LUMORA is a fictional online learning platform concept developed for demonstration purposes. All courses, lessons, instructors, learning paths, progress data, achievements, and membership offers are illustrative and do not represent an accredited educational service.

- **Research & art direction:** [docs/research/lumora.md](../../docs/research/lumora.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Live preview:** [devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/lumora/](https://devengine-build-fast-learn-smart.github.io/devEngine-landing-pages-house/lumora/) (after the next deployment)

## Identity & positioning

- **Name:** LUMORA ("lumen" + "aurora": light, and a beginning).
- **Tagline:** *Learn Without Limits.* The brief offers *Your next chapter starts with learning.* as an alternative (see the note under [Known limitations](#known-limitations)). The tagline lives in `src/data/site.ts`, so it can be swapped there.
- **Positioning:** a calm, modern learning platform for curious adults. Learning is presented as a structured, visible journey: categories → paths → courses → lessons → practice → projects → progress. It makes no accreditation, certification, job-placement or outcome claims.

## Design system

- **Concept: "light on paper".** Warm paper grounds, a deep ink navy, one confident cobalt, and soft pastel category fields. It uses original SVG course covers, path diagrams and lesson visuals instead of stock UI screenshots.
- **Palette** (`src/styles/index.css`, `@theme`):
  - Grounds: paper `#FAF9F6`, white; dark sections in ink `#202746`.
  - Accents: cobalt `#3156D8` (text-safe primary), electric `#4777F5` (decorative only), sky `#A9BDFF` (accent on dark).
  - Text-safe secondary colours: muted `#5A6071`, violet-ink `#6447C4`, success-ink `#237A59`, error-ink `#B42318`, on-dark-muted `#C3C8DA`. Field strokes use `#8A8FA0`.
  - Category pastels: blue-soft, violet-soft, mint, orange-soft, yellow-soft, rose-soft.
  - The brief's suggested muted grey `#73798A` measured 4.13:1 on paper, which fails WCAG AA. It was darkened to `#5A6071`.
- **Type:** Sora Variable (display) and Inter Variable (interface), both SIL OFL 1.1 via Fontsource. Numbers use tabular numerals.
- **Components:** `.btn` (primary / secondary / ink / light / ghost-dark / sm), `.chip`, `.tag`, `.concept-tag`, `.card`, `.lift`, `.field`, `.check`, `.bar`, `.tab`, `.marker`, `.prose-lesson` and `.opt[data-state]` (quiz options).
- **Motion:** CSS only (staggered hero words, floating cards, rise-in, bar growth, toast). An IntersectionObserver reveals sections. Under `prefers-reduced-motion: reduce`, everything is static.

## Sections

Numbered markers 01–18 follow page order.

1. Announcement bar (dismissed for the session)
2. Header: Explore mega-menu (categories and paths), Learning Paths, For Teams, Instructors, About, search shortcut, **Sign In** and **Start Learning**. Sticky, with the active section marked. Full-screen mobile menu.
3. Hero "Learn Without Limits." with a live course card, weekly-goal ring and knowledge-check card
4. 01 About / philosophy
5. 02 Categories (six, with course counts and mastery)
6. 03 Learning paths (four, with a sequential path dialog)
7. 04 Explore: catalogue search, filters, sort and load more
8. 05 Featured course
9. 06 Lesson experience (curriculum, lesson reader, activities, notes, resources)
10. 07 Practice: knowledge check
11. 08 Learner dashboard (Overview / My Courses / Paths / Achievements tabs)
12. 09 Progress and mastery
13. 10 Instructors
14. 11 Project-based learning
15. 12 How it works (five steps)
16. 13 Why LUMORA (six principles)
17. 14 Plans (Starter, Plus, Pro, comparison table, teams)
18. 15 Community
19. 16 Learner stories (illustrative)
20. 17 Journal (six articles with a reading dialog)
21. 18 FAQ (12 questions)
22. Final CTA
23. Footer: disclosure, DevEngine licence notice, back to top

## Architecture & stack

- **Stack:** Vite 8, React 19, TypeScript 6, Tailwind CSS 4. No router, UI, animation, chart or state library, and no third-party requests.
- **Dependencies:** `react`, `react-dom`, `@fontsource-variable/sora`, `@fontsource-variable/inter`.
- **Layout:**
  - `src/data/`: `site.ts`, `categories.ts`, `courses.ts`, `learning-paths.ts`, `lessons.ts`, `quizzes.ts`, `instructors.ts`, `projects.ts`, `plans.ts`, `community.ts`, `journal.ts`, `learner.ts` and the generated `images.ts`.
  - `src/lib/`: `catalog.ts` (pure search, filter and sort), `progress.ts` (pure progress, mastery and achievement derivations), `store.tsx` (`ProgressProvider`), `ui.tsx` (`UiProvider`: catalogue filters and the single open dialog), `lesson-types.ts`, `scroll.ts`, `style.ts` and `asset.ts`.
  - `src/hooks/`: `useReveal`, `useActiveSection`, `useScrollPosition` and `useLatest` (keeps dialog content in place during the exit animation).
  - `src/components/art/`: original SVG art: logo, icon set, category glyphs, 17 course covers, path and project art, lesson visuals, ring and bar.
  - `src/components/ui/`: Modal (native `<dialog>`, mounted only while open, with exit animation), Picture (AVIF/WebP), SectionHead, CourseCard.
  - `src/components/layout/`, `sections/` and `dialogs/` (course drawer, path, project, article, sign-in / plan / teams info).

## Catalogue structure

- **17 courses** (`src/data/courses.ts`). Fields: id, title, short and long descriptions, category, instructor, levels, price (USD, several free), rating label, topics, skills, outcomes, prerequisites, final project, and a curriculum of modules and lessons.
- **Lesson types:** video, reading, practice, quiz and project, each with an icon and label.
- **Derived, not hard-coded:** duration, lesson count and module count come from the curriculum (`courseMinutes`, `lessonCount`).
- **Filters:** category, level, duration bucket (under 2 h, 2–5 h, 5–10 h, 10 h+), price (all / free / paid) and instructor (set from an instructor profile). Active filters appear as removable chips.
- **Search** matches title, short description, category, instructor name, topics and skills.
- **Sort:** Featured, Newest, Shortest, Longest, Price low to high, Price high to low.
- **Results:** a polite live count, "Load more" in steps of 9, and an empty state with a reset. On mobile, filters open in a drawer.

## Categories

Technology & Development, Design & Creativity, Business & Entrepreneurship, Data & AI, Marketing & Communication, and Personal & Professional Growth. Selecting a category filters the catalogue and scrolls to it. Each card shows the course count and the sample learner's mastery in that category.

## Learning path model

- **Four paths** (`src/data/learning-paths.ts`): Frontend Developer, Product Designer, Creative Brand Builder, and Data & AI Explorer.
- Each path is an ordered list of steps. A step is a named stage, an existing catalogue course and a sentence on why it sits there. Paths also list their level, prerequisites, outcomes and a final project.
- Total duration, lesson count and progress are derived from the courses in the path. The path dialog walks through the steps in order (previous / next).

## Lesson architecture

- The lesson player opens *Designing Digital Experiences* (`c03`), module 3 (`src/data/lessons.ts`).
- Four lessons have full content: objectives, introduction, sections, an original example visual, concept tags, takeaways, an activity and resources. Lesson 5 is the knowledge check.
- **Activities:** choice tasks with feedback, plus a spacing slider on lesson 2 (24–40 px is the good range).
- **Notes** are saved per lesson in `localStorage` (`lumora:lesson-notes`).
- Marking a lesson complete updates the course, path, category, dashboard and achievements immediately.

## Knowledge check

- Five questions (`src/data/quizzes.ts`), each with one correct answer and an explanation.
- Answers lock after checking, with correct / incorrect states that do not rely on colour alone. A summary shows the score, and the quiz can be retried.
- Completing the check records a quiz attempt and can unlock the *Knowledge check* achievement.

## Learner dashboard

- A sample learner, **Riley** (`src/data/learner.ts`), clearly labelled as sample data.
- **Tabs** (roving tabindex, arrow keys): Overview (continue learning, weekly goal ring, 7-day activity chart, recent lessons), My Courses (enrolled courses with progress), Paths, and Achievements.
- **Progress & mastery** (section 09): per-category mastery states are Not started, Exploring (<25%), Practicing (25–60%), Confident (60–<100%) and Completed.
- **Achievements:** First lesson, Explorer, Knowledge check, First course, First project and Weekly goal (180 minutes). Unlocking one shows a toast and is announced to screen readers.

## Local progress state

- `ProgressProvider` (`src/lib/store.tsx`) is a reducer persisted to `localStorage` under `lumora:demo-progress` (schema version 1). Invalid or stale data falls back to the seed.
- **Seed:** courses c03, c01 and c08 enrolled (about 37%, 26% and 9%), c15 wishlisted, 120 minutes this week and four recent lessons.
- Weekly activity is keyed by ISO date, covering the last seven days up to today, so the chart stays correct on later visits.
- **Reset demo progress** in the dashboard restores the seed.
- Everything the dashboard shows (percentages, mastery, achievements, minutes) is derived from that state by the pure functions in `src/lib/progress.ts`.

## Static demo limitations

- No back end, accounts, payments, enrolment, video streaming or certificates. Sign In, Start Learning, plan and teams buttons open explanatory dialogs. Nothing is submitted.
- Courses, instructors, lessons, ratings, stories, community posts, plans and prices are illustrative. Instructors are fictional people shown with licensed stock portraits.
- Only demo progress, lesson notes and the dismissed announcement persist. Filters and dialogs reset on reload.
- Video lessons show a poster with a "demonstration placeholder" note; no video plays. The written lesson carries the full content.

## Responsive design

- Checked at 20 viewports from 320 px to 2560 px, plus landscape phones, with no horizontal overflow.
- Mobile gets a full-screen menu, a filter drawer, a stacked dashboard, a 2-column stat grid, and buttons whose labels wrap below 22.5 rem.

## Assets & licensing

17 Unsplash-licence photos (credits in [ASSET_CREDITS.md](../../ASSET_CREDITS.md#lumora)). To regenerate the AVIF + WebP renditions:

```bash
bash apps/lumora/scripts/build-images.sh   # needs curl, sips, cwebp, avifenc
```

The script converts every photo to sRGB before encoding (one source embeds a custom monitor profile). `src/data/images.ts` holds the intrinsic sizes, alt text and focal points. `vite.config.ts` preloads the Sora face used by the hero headline. The logo, icons, course covers, path and project art, lesson visuals, favicon and OG image are original work. The OG image is a screenshot of the page's own hero.

## Install, develop, build, preview

```bash
pnpm install                                  # from the repository root
pnpm --filter @devengine/lumora dev           # local dev server
pnpm --filter @devengine/lumora lint
pnpm --filter @devengine/lumora typecheck
pnpm --filter @devengine/lumora build         # production build → apps/lumora/dist
pnpm build:pages && pnpm preview:pages        # whole Pages site at /dev-engine-landing-pages/lumora/
```

## GitHub Pages base path

The app is served at `/<repository>/lumora/`. When `GITHUB_PAGES=true` (as `pnpm build:pages` sets it), `vite.config.ts` derives the base from the repository name and the slug in `design.config.json`, and adds absolute `og:url` / `og:image` values at build time. Asset paths go through `src/lib/asset.ts`, so they follow the base.

## Known limitations

- **Tagline overlap:** "Learn Without Limits." is a common phrase and matches a large learning platform's headline (see the research notes). It was kept because the brief specifies it. The brief's alternative is ready if a more distinctive line is preferred.
- Demo progress lives in one browser only. Clearing site data resets it.

## Licence

Original DevEngine design. The standard DevEngine licence notice is rendered in the footer (`src/components/layout/LicenceNotice.tsx`); keep its wording unchanged.
