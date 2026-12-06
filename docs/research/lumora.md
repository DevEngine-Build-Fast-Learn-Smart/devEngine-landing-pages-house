# LUMORA — research & art direction

> Slug: `lumora` · App: `apps/lumora` · DevEngine design #010 · Status: research, 2026-12-06
> A source counts as reviewed only if it was actually accessed. No sign-in, paywall or bot protection was bypassed. Pages were read as text with WebFetch. Where WebFetch failed, a plain `curl` request (default client, no spoofed browser headers) was used only to record the HTTP status and, where the server returned normal HTML, to read its server-rendered text. **Images, video and interactive states were not seen**, so visual observations come only from text, labels and alt text. Homepages only, unless stated. No search, enrolment, trial, quiz or account flow was entered.

**Brief summary**

- **Category:** EdTech / online learning. LUMORA is a **fictional** learning platform. It has no real courses, instructors, accreditation, learners, certificates or memberships.
- **Tagline:** "Learn Without Limits." Statement: "Discover your potential. Build meaningful skills. Keep moving forward."
- **Audience:**
  - self-directed adult learners exploring a new skill or a career step
  - people returning to learning who need structure and visible progress
  - small teams looking for structured paths (the "For Teams" nav item)
  - DevEngine buyers evaluating an EdTech landing-page design
- **Conversions (all demo-only):** explore and filter the catalog (primary), open a course, follow a learning path, enrol in the demo, try a lesson and a knowledge check, view the dashboard preview, compare membership plans.
- **Personality:** curious, optimistic, intelligent, encouraging, inclusive. Modern and warm, never childish, never an LMS template or a marketplace.

**Key findings**

- **The tagline collides with a real platform.** Coursera's homepage hero headline, read this session, is "Learn without limits". The brief mandates "Learn Without Limits." for LUMORA. A common phrase is not a design copy, but it is the single most visible line on both pages. **Recommendation to the lead:** keep it only if the user accepts the overlap, or let the hero lead with the brief's statement ("Discover your potential…") and keep the tagline secondary. This is flagged, not decided, here (§5.1, §14.9).
- **Readable platforms sell the outcome, not the catalog.** Coursera, edX, Codecademy and DataCamp lead with goals ("career", "upskilling", "develop your skills"), partner logos and certificates. None shows full course cards with rich metadata on the homepage. LUMORA must not imitate the credential and employer-logo framing: it has no partners and no accreditation.
- **Course cards carry type + level + duration.** Codecademy cards show content type, title, description, level and duration. edX cards show institution, programme type and course count. Skillshare path cards show title, class count and total duration. These are the fields learners scan for.
- **Paths are "sequential, hand-picked" sets.** Skillshare's paths page (read via plain curl) describes paths as curated classes "that build on one another", with titles phrased as outcomes ("Build Your Foundation in Figure Drawing").
- **The most useful UX guidance came from CDC's E-learning Essentials.** The brief's PDF URL returns 404, but the guide and its companion checklist are published at sibling URLs on cdc.gov (found by web search, §2). They give concrete, citable principles: location feedback, resume-where-you-stopped, chunking, Next/Back placement, one idea per question, plausible distracters, meaningful feedback.
- **Khan Academy (all four URLs), Skillshare home, MasterClass and Uiverse were bot-walled; Nicelydone was a sign-in wall.** Mastery and dashboard patterns from Khan Academy are therefore **not verified this session** and are labelled wherever used.

---

## 1. Research date and method

**2026-12-06.** All access checks and observations were made on this date. Live sites may change after it.

**Method:**

1. Read the brief digest, `memory.md` §5–7 and the most recent research file (`vestora.md`) for structure.
2. Fetched all 24 brief URLs with WebFetch, asking each for structure, discovery patterns, card metadata, progress framing and pricing as text.
3. For every WebFetch failure, one plain `curl` request with the default client recorded the HTTP status and page title. Challenge pages (Cloudflare "Just a moment…", "Attention Required!", "Client Challenge") were recorded as blocked and **not** retried with other headers.
4. For the CDC PDF (404), one web search on cdc.gov located the current guide and checklist. Both PDFs were fetched with WebFetch and converted to text locally with `pdftotext`.
5. Observations were abstracted into principles. Nothing was copied (§15, §17).

## 2. Source URLs

**DevEngine design references (memory.md §5)**

| # | URL |
|---|-----|
| 1 | https://21st.dev/ |
| 2 | https://launches.uicomet.com/products/uilora-bc1Uu |
| 3 | https://www.uilora.com/get-started/web/templates |
| 4 | https://forgegui.com/create |
| 5 | https://uiverse.io/ |
| 6 | https://sceneai.art/ |
| 7 | https://kexsio.com/websites |
| 8 | https://designspells.com/ |
| 9 | https://nicelydone.club/library/screens |

**Educational references (brief)**

| # | URL |
|---|-----|
| 10 | https://www.coursera.org/ |
| 11 | https://www.khanacademy.org/ |
| 12 | https://support.khanacademy.org/hc/en-us/articles/46935588089997-How-do-I-use-the-student-dashboard-in-Khan-Academy |
| 13 | https://brilliant.org/ |
| 14 | https://www.skillshare.com/ |
| 15 | https://www.skillshare.com/en/paths |
| 16 | https://www.domestika.org/ |
| 17 | https://www.codecademy.com/ |
| 18 | https://www.masterclass.com/ |
| 19 | https://www.edx.org/ |
| 20 | https://www.datacamp.com/ |
| 21 | https://www.cdc.gov/training-development/media/pdfs/2024/04/Formative-Evaluation_CDC_E-learning-Essentials.pdf |
| 22 | https://www.coursera.org/campus/compare-plans/ |
| 23 | https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery |
| 24 | https://support.khanacademy.org/hc/en-us/articles/47078681852045-Where-can-I-view-my-skill-progress-in-Khan-Academy-Reimagined |

**Secondary sources (found by one cdc.gov web search; not in the brief)**

| # | URL | Why |
|---|-----|-----|
| S1 | https://www.cdc.gov/training-development/media/pdfs/2024/04/CDC-e-learning-essentials.pdf | Current location of *CDC's E-learning Essentials* (28 pp.), which contains the "Formative Evaluation" section the brief's URL pointed to |
| S2 | https://www.cdc.gov/training-development/media/pdfs/2024/04/quality-e-learning-checklist.pdf | CDC's *Quality E-learning Checklist* (2 pp.), described as usable "as part of a formative evaluation" |

## 3. Actual access status

| # | Source | Access | Notes |
|---|--------|--------|-------|
| 1 | 21st.dev | ✅ fetched OK | Homepage text; category names only, no component previews |
| 2 | launches.uicomet.com/…/uilora-bc1Uu | ✅ fetched OK | Directory listing page |
| 3 | uilora.com/get-started/web/templates | ✅ fetched OK | 12 templates visible; "Show more" collapsed |
| 4 | forgegui.com/create | ✅ fetched OK | Landing text; gallery appears client-loaded |
| 5 | uiverse.io | ❌ blocked | WebFetch HTTP 403. curl: **403**, Cloudflare "Attention Required!". No observations |
| 6 | sceneai.art | ✅ fetched OK | Prompt titles only, no prompt text |
| 7 | kexsio.com/websites | ✅ fetched OK | Categories and item titles |
| 8 | designspells.com | ✅ fetched OK | 20 example titles |
| 9 | nicelydone.club/library/screens | 🔒 sign-in wall | Only "Continue with Google / email". No observations |
| 10 | coursera.org | ✅ fetched OK | Homepage text (carousel possibly partial) |
| 11 | khanacademy.org | ❌ blocked | WebFetch returned "A required part of this site couldn't load". curl: HTTP 200 but page titled **"Client Challenge"** (3 KB). No observations |
| 12 | Khan support: student dashboard | ❌ blocked | WebFetch 403. curl: **403**, Cloudflare "Just a moment…". Not read |
| 13 | brilliant.org | ✅ fetched OK | Homepage text |
| 14 | skillshare.com | ❌ blocked | WebFetch 403. curl: **403**, Cloudflare "Just a moment…". No observations |
| 15 | skillshare.com/en/paths | ⚠️ WebFetch 410 → ✅ via curl | WebFetch returned HTTP 410 Gone. Plain curl returned **HTTP 200**, ~2.4 MB server-rendered HTML titled "Learning Paths - Curated Courses on Skillshare"; intro text and ~95 path titles with class counts and durations read |
| 16 | domestika.org | ✅ fetched OK | Text-only rendition (no course cards) |
| 17 | codecademy.com | ✅ fetched OK | Homepage text incl. card fields |
| 18 | masterclass.com | ❌ blocked | WebFetch 403. curl: **403**, Cloudflare "Just a moment…". No observations |
| 19 | edx.org | ✅ fetched OK | Homepage text incl. card fields |
| 20 | datacamp.com | ✅ fetched OK | Homepage text |
| 21 | cdc.gov …/Formative-Evaluation_CDC_E-learning-Essentials.pdf | ❌ 404 | WebFetch 404. curl: **404**, "Page Not Found \| CDC". Content read instead from S1/S2 |
| 22 | coursera.org/campus/compare-plans/ | ✅ fetched OK | Full comparison text |
| 23 | Khan support: Course and Unit Mastery | ❌ blocked | WebFetch 403. curl: **403**, Cloudflare "Just a moment…". Not read |
| 24 | Khan support: skill progress (Reimagined) | ❌ blocked | WebFetch 403. curl: **403**, Cloudflare "Just a moment…". Not read |
| S1 | CDC E-learning Essentials (PDF) | ✅ fetched OK | Binary PDF saved by WebFetch; text extracted locally with `pdftotext` (1,222 lines) |
| S2 | CDC Quality E-learning Checklist (PDF) | ✅ fetched OK | Same method (113 lines) |

**Summary:** 15 of 24 brief URLs were readable (counting Skillshare paths via plain curl). 8 were blocked by bot protection (Uiverse, Khan Academy ×4, Skillshare home, MasterClass) or a sign-in wall (Nicelydone); the CDC PDF URL was a 404, but its content was read from the two secondary CDC PDFs.

## 4. Observations from the DevEngine references (EdTech relevance)

Abstract patterns only. No copy, layout, imagery, prompt or code is carried into LUMORA.

| # | Reference | Observation relevant to LUMORA |
|---|-----------|--------------------------------|
| 1 | 21st.dev | Names heroes, pricing sections, testimonials, **buttons, inputs and dialogs** as "marketing blocks and UI primitives", plus templates and themes. No learning-specific components (progress, tabs, quizzes, dashboards) are named on the homepage. **Use:** confirms dialog + input primitives for the course detail drawer and catalog search; LUMORA builds its own |
| 2 | Uilora on UIComet | Positions a component library on **developer speed** with a few concrete claims (700+ components, animations, MCP support) and one CTA; no screenshots or pricing on the listing. **Lesson:** one clear promise and one action. For LUMORA: a short value line per section, never a wall of claims |
| 3 | Uilora templates | Complete landing pages (Awwwards, Brutalism, Chrome Liquid, Dimensions, Disordered Grid, Energy Beam) and startup pages ("value proposition, features, pricing, and sign-up"). "SaaS Dashboards (15+)" exists in the sidebar but was not expanded. **No education or course template** visible. LUMORA fills that gap with a calm, product-UI-led direction rather than an expressive effect |
| 4 | ForgeGUI | AI game-asset generator (thumbnails, icons, GUI sets, GLB); FAQ says generated assets are the user's with commercial rights, but free-tier output may go to a public catalogue. **Not used:** LUMORA course covers are original code-generated SVG, so there is no third-party asset licence to track |
| 5 | Uiverse | Blocked (403). No observations |
| 6 | SceneAI | Prompt titles are heroes and galleries ("Stories in Light", "Curved Image Gallery", "3D Image Ring"). **No education theme.** The title "Lumenix Landing Page" shares a light-related root with LUMORA's "lumen" idea; only the title was seen, so nothing is derived from it, and LUMORA's lumen mark is defined independently (§14.4). "Nexora" and "Velora" titles match earlier DevEngine names, as noted in prior research |
| 7 | Kexsio websites | Categories: Portfolio, Agency, E-commerce, Food & Drink, Travel, Health & Medical, Finance & Crypto, 3D & Interactive, Cleaning, Dashboard, Architecture. **No Education category or item.** An EdTech page adds range to a template collection |
| 8 | Design Spells | 20 titles; none about progress, completion, quizzes or streaks. Nearest: "Effort picker animations in Gentler Streak", "Smooth sheet transitions in Sudoku a Day", "Skeuomorphic traditional tear off calendar". **Principle:** small tactile feedback at moments of commitment. LUMORA applies it once, to lesson completion and quiz feedback, not everywhere |
| 9 | Nicelydone | Sign-in wall. No observations |

## 5. Observations from the educational platforms

Format per source: **observed** (what was actually read) → **principle** → **original LUMORA transformation**.

### 5.1 Coursera — fetched OK

- **Observed:**
  - Nav by audience (Individuals, Businesses, Universities, Governments), Explore menu, Degrees, Log In, "Join for Free".
  - Hero headline **"Learn without limits"**, subhead "Start, switch, or advance your career", CTA Join for Free; carousel promos for Teams and an AI series.
  - "Trending searches" chips (Python, Data Analytics, Project Management) instead of a visible search box in the captured text.
  - "Explore categories" (12 subjects), a **goal selector** ("What brings you to Coursera today?" with four goals), "Get job-ready" topic tabs.
  - Partner logo strip, a career-outcome percentage statistic, testimonials, FAQ on accreditation.
  - No course cards with metadata were captured.
- **Principle:** route by intent early (goal selector), offer one-tap starting points (trending chips), keep category entry shallow.
- **LUMORA transformation:**
  - A **"Start from a feeling, not a filter"** row of curiosity prompts in the hero ("I want to build something", "I want to design", "I want to understand data"…) that each pre-set a catalog category. Original copy; no goal-quiz clone.
  - **No** partner logos, outcome statistics, testimonials or accreditation language (LUMORA has none).
  - **Tagline risk:** the brief's "Learn Without Limits." equals Coursera's hero line (case aside). Flagged in Key findings and §14.9.

### 5.2 Coursera Campus compare plans — fetched OK

- **Observed:** two plans (Career Academy Plus, Full Catalog) compared across ~30 rows in seven groups (Content and Credentials, Learner Experience, Skills Platform, Authoring and Curation, Academic Integrity, Integrations, Customer Support and Services). Each cell states "Included in" / "Not included in". No prices, no highlighted plan; both CTAs are "Contact Us".
- **Principle:** grouped comparison rows with explicit text states (not just icons) are accessible and scannable.
- **LUMORA transformation:** three illustrative plans (Starter / Plus / Pro, from the brief) above a **grouped comparison table** (Learning, Practice, Progress, Projects) whose cells read "Included" / "Not included" as text with an icon, so screen readers and colour-blind users get the same information. Plus carries a "Most balanced" marker (a lumen arc, not a ribbon). CTAs open an honest "demonstration only — no purchase" state.

### 5.3 Khan Academy (homepage, dashboard, mastery, skill progress) — all blocked

- **Observed:** nothing. Homepage served a client challenge; the three help articles returned Cloudflare 403 challenges.
- **General knowledge, not verified this session:** Khan Academy is widely known for skill-level mastery labels (for example Attempted → Familiar → Proficient → Mastered) that roll up into unit and course mastery percentages, and for a learner dashboard listing courses and assignments. Because this was not verified, LUMORA does **not** reuse any Khan label set or point system.
- **LUMORA transformation:** the brief's own five demo states — **Not Started · Exploring · Practicing · Confident · Completed** — are used, defined by LUMORA's local rules (§10), and labelled "demo progress, not an assessment of competence".

### 5.4 Brilliant — fetched OK

- **Observed:** hero "Your personal tutor for math and coding"; two audience entries ("I'm a learner", "I'm a parent or teacher"); an AI tutor that "asks guiding questions" on a shared canvas; adaptive plan with regular assessments; tabbed topic lists with "N more topics" counts; a card saying users "see what they've mastered and what needs work". No streaks or prices on the homepage.
- **Principle:** show learning as **doing** (guided questions), and show mastery as "what you know / what needs work" rather than a single score.
- **LUMORA transformation:** the knowledge check ends with a **"Strong / Revisit"** split listing which concepts each question covered, linking "Revisit" items back to the lesson section. No AI tutor is claimed or simulated.

### 5.5 Skillshare home — blocked

No observations (Cloudflare 403).

### 5.6 Skillshare Learning Paths — read via plain curl

- **Observed:**
  - Headline "Reach Your Learning Goals With Hand-Picked, Sequential Classes"; intro: curated classes "that build on one another, reinforcing lessons", "from beginner to advanced".
  - ~95 path tiles. Each text tile carries only **title, class count and total duration** (e.g. "7 classes (11h 29m)"). No per-tile level field was found in the text; level words appear in the intro and inside some titles.
  - Titles are **outcome verbs**: "Build Your Foundation in…", "Start Your Freelance Video Editing Career", "Discover the Art and Science of Drawing".
- **Principle:** a path is a promise of sequence; class count + total time is the minimum honest metadata; outcome-phrased titles motivate.
- **LUMORA transformation:** four paths (brief) shown as a **station line** (§7) rather than a tile grid. Each path card adds what the observed tiles lacked: level, prerequisites, outcomes and a final project, all computed or drawn from `learning-paths.ts`. Total duration and course count are **computed** from the mapped courses, never typed by hand.

### 5.7 Domestika — fetched OK (text rendition)

- **Observed:** H1 "Learn and develop your creative skills"; links to courses by category, by area, by software, and Teachers; an eight-point "What to expect" list (self-paced, unlimited access, industry experts, community, certificates for Plus members, in-house production); courses built around "real-world projects".
- **Principle:** multiple **facets of entry** (category, area, software/tool, teacher) and project-centred courses.
- **LUMORA transformation:** catalog search matches title, category, instructor, topic and **skill tags** (the "by software/area" idea as tags). Every course has a named project output shown on its card back and in the detail drawer.

### 5.8 Codecademy — fetched OK

- **Observed:**
  - Hero "Develop your /skills" with a rotating word and a **pause control** for the animation.
  - Catalog section with subject/language filters and "Load more"; a goal quiz plus search-as-you-type.
  - **Course cards:** content type, title, description, level, duration. Typed offerings: "Career path" (95 h), "Course" (24 h), "Certification path" (14 h), "Skill path" (4 h), with labels such as "Beginner Friendly" / "Intermediate".
  - "Learn by doing": instruction panel + code editor + live output + AI assistant.
  - Employer logo row, three named learner testimonials.
- **Principle:** card metadata = type + level + duration; a visible **pause control** for any auto-animation; split instruction/practice panes.
- **LUMORA transformation:**
  - Card meta row: category chip, level, duration, lesson count, illustrative price/"Free preview".
  - Any looping hero motion has a visible pause button (WCAG 2.2.2) and stops under reduced motion.
  - Lesson reader uses a **reading column + notes/resources panel** split (§9); no in-browser code editor is faked.
  - No employer logos or testimonials.

### 5.9 MasterClass — blocked

No observations (Cloudflare 403). Instructor presentation in §11 does not draw on it.

### 5.10 edX — fetched OK

- **Observed:** dismissible promo bar; "Explore top courses" with five subject tabs (AI, Computer Science, Data Science, Business, Healthcare); **cards show image, institution name and logo, programme-type label, and course count** for multi-course programmes; no duration on cards; learner stats, testimonials, enterprise pitch.
- **Principle:** subject tabs as the first filter; a programme-type label distinguishes single courses from bundles.
- **LUMORA transformation:** category is the first filter (six chips with computed counts). Paths are visually distinct from courses (station-line motif vs cover art), so the "type" label is carried by form, not just a chip. Duration **is** shown on every card (unlike observed edX cards) because the brief makes duration a filter.

### 5.11 DataCamp — fetched OK

- **Observed:** business-first hero; "A path for every goal" with collapsible groups (Top Courses, AI, Career Tracks, Skill Tracks) whose cards show level, duration and learner counts; persona routing (career switchers, team leaders, skill-up); "short videos broken up by interactive exercises"; certification cards referencing XP; a mobile streak mention.
- **Principle:** short instruction alternating with practice; collapsible grouping keeps a long list calm.
- **LUMORA transformation:** each lesson in the reader alternates **concept → mini-activity**; curriculum modules in the drawer are collapsible. LUMORA shows **no learner counts, XP or streak pressure**; weekly activity is shown as a gentle goal ring, not a streak to lose.

### 5.12 CDC E-learning Essentials + Quality E-learning Checklist — read from S1/S2

(The brief's URL is 404; content was read from the current CDC PDFs.)

- **Observed (verbatim headings / short quotes):**
  - Components and best practices: **Analysis, Interactivity, Interface and Navigation, Content, Product Evaluation, Learning Assessment**.
  - Interface and Navigation: "learner-friendly with a main menu and other navigational elements that help learners know where they are within the course and move easily through it."
  - Design Practices: navigation clear to learners "who have limited Web and computer experience"; "Next and Back buttons are located at lower right"; "Learners can exit the course and resume work at the place where they stopped"; "Feedback is provided on the learner's location within the course"; content indexed; "adequate white space"; a consistent template; "Related information is chunked for ease of scanning"; lists serialized with bullets or numbers; "Tab labels are short and descriptive".
  - Content: conversational style (active voice, present tense, second person); key messages first; avoid all-caps and underlines; bold/italic only occasionally; graphics need alt text; tabular data in simple accessible tables.
  - Interactivity (Donahue 2005 table): use interaction after key concepts; "Provide positive reinforcement that the user is making progress"; feedback that shows the value of good responses.
  - Formative Evaluation: "one quality assurance check before a product is released"; prototypes/mock-ups; "Peer reviews, pilot tests, and usability tests are all formative evaluation methods that require only about five persons".
  - Question development: clear instructions, match objectives, "Place correct answers in random positions", "meaningful feedback that reinforces learning", "Test one idea per item"; distracters "seem completely reasonable to the unprepared learner", "based on content within the course", "similar to the correct answer in construction and length". Multiple-choice, true-false and select-all are described as easy to build and accessibility-compliant.
  - Checklist adds: numbered pages, contents menu, course information tabs, Resources/References/Glossary tabs, Section 508 for interactions and images, images consistent in style and quality over quantity.
- **Principle and transformation:** see §10 and §13, where each CDC point maps to a concrete LUMORA rule.

### 5.13 Cross-platform summary (accessible sources only)

| Pattern | Seen at | LUMORA stance |
|---------|---------|---------------|
| Goal/intent routing | Coursera, Brilliant, Codecademy, DataCamp | Yes, as curiosity prompts that set a filter |
| Partner/employer logos, outcome stats | Coursera, Codecademy, DataCamp, edX | **No** — would be fabricated |
| Certificates / accreditation | Coursera, edX, Domestika, DataCamp | **No** — FAQ states LUMORA is not accredited and issues no certificates |
| Type + level + duration on cards | Codecademy, DataCamp; edX (type only) | Yes |
| Sequential curated paths | Skillshare, Codecademy, DataCamp | Yes, as station lines |
| Learn-by-doing alternation | Codecademy, DataCamp, Brilliant | Yes, concept → mini-activity |
| Streaks / XP / learner counts | DataCamp | **No** — encouraging, not gamified pressure |
| Pause control for auto-motion | Codecademy | Yes |

## 6. Course discovery patterns

| Question | Evidence | LUMORA decision |
|----------|----------|-----------------|
| First entry | Coursera trending chips + goal selector; edX subject tabs | Hero curiosity prompts + six category tiles (§5 of brief) that set the catalog filter and scroll to it |
| Search scope | Domestika facets (category, area, software, teacher); Codecademy search-as-you-type | One search field matching **title, category, instructor, topic and skill tags**, debounced, with a clear (×) button and a live result count |
| Filters | edX subject tabs; Codecademy subject/language filters | Category chips (with computed counts), Level (Beginner / Intermediate / Advanced / All Levels), Duration (<2 h, 2–5 h, 5–10 h, 10 h+), Price (All / Free / Paid). Desktop: horizontal bar; mobile: a filter **drawer** with a live "Show N courses" button |
| Advanced level | Brief requires the filter | Two extra courses at Advanced (e.g. "JavaScript Interfaces in Depth", "Design Systems at Scale") so the filter is never empty |
| Sort | — | Featured (default), Newest, Shortest, Longest, Price low→high, Price high→low |
| Visibility of state | Codecademy "Load more"; general practice | Removable active-filter chips, "Reset all", result count in an `aria-live="polite"` region |
| Empty state | — | Names the active constraints and offers one-tap removal of the most restrictive one, plus "Clear search" |
| Card metadata | Codecademy (type, level, duration), Skillshare paths (count, duration) | Cover, category chip, title, one-line description, instructor, level, duration, lessons, price label, "Explore course" |
| Discovery from people | Domestika "Teachers" link | Each instructor's "Explore courses" sets an instructor filter chip |

All counts and durations are computed from `courses.ts`; nothing in JSX hard-codes a number.

## 7. Learning path structures

- **Evidence:** Skillshare paths ("hand-picked, sequential classes that build on one another", title + class count + total duration); Codecademy and DataCamp typed path labels with durations.
- **LUMORA model (`learning-paths.ts`):** id, slug, title, description, target skill area, `courseIds[]` (ordered stations), computed total duration and course count, level, prerequisites, outcomes, final project, cover artwork seed.
- **Mapping:** the brief's step names map to real catalog courses (e.g. Frontend Developer → C01 Modern Web Development → advanced JS course; Data & AI Explorer → C08 → C02 → C08 viz module → C09). Where a step has no dedicated course, the station points to the relevant **module** of a course, labelled as such, so no phantom course exists.
- **Presentation — "station line":** numbered stations (01–04) joined by a 2px line. A station shows course title, duration and state (not started / in progress / done). The line fills with cobalt as stations complete. Selecting a station opens that course's detail drawer; "Next station" is always one action.
- **Language:** "a journey", "next station". **No** job titles promised, no "job-ready" or accreditation wording; path names are read as skill areas, with a footnote "Paths are learning sequences, not career qualifications."

## 8. Dashboard organization

- **Evidence:** Khan Academy's dashboard article was blocked (not verified). CDC: help learners "know where they are" and "resume work at the place where they stopped". DataCamp: progress is mostly implied on its homepage.
- **LUMORA structure:** tabs **Overview · My Learning · Learning Paths · Projects · Achievements · Profile** (brief), implemented as an ARIA tablist with roving focus.
  - **Overview:** greeting for the fictional learner, **"Continue where you left off"** card (CDC resume principle) linking straight into the lesson reader, weekly goal ring, current courses with progress, recently viewed lessons, recommended next, upcoming milestones.
  - **My Learning:** enrolled courses with progress bar, level, last lesson and "Continue".
  - **Learning Paths:** active path station line with the next course highlighted.
  - **Projects:** sample projects with status (Not started / In progress / Submitted — demo) and detail view.
  - **Achievements:** First Lesson Completed, First Course Finished, First Project Submitted, Learning Explorer — locked/unlocked by real local state.
  - **Profile:** fictional learner, interests, goal.
- **Mobile:** not a shrunken sidebar. Tabs become a horizontally scrollable segmented strip pinned under the dashboard title; Overview cards stack in priority order (Continue → Goal → Courses).
- **State:** a single reducer (`progress` store) is the source of truth for lesson completion, quiz results, enrolments and achievements; dashboard, catalog badges and the progress section all read it. Non-sensitive demo progress persists under one `localStorage` key with a "Reset demo progress" control.
- **Labelling:** a persistent "Dashboard preview · demo data stored only in this browser" banner. Sign In opens an explanation, not a fake auth form.

## 9. Lesson player patterns

- **Evidence:** CDC — main menu/contents, location feedback, Next/Back at lower right, chunking, white space, short tab labels, Resources/Glossary tabs; Codecademy — instruction pane beside practice pane; DataCamp — short instruction broken by exercises.
- **LUMORA lesson reader** (sample: "Designing Your First User Interface", from C03):
  - **Header:** course › module breadcrumb, lesson title, "Lesson 3 of 6 · 12 min", progress bar for the module.
  - **Curriculum panel** (left on desktop, collapsible sheet on mobile): modules and lessons with type icons and done/active/locked states; the active lesson is marked with `aria-current="step"`.
  - **Reading column:** max ~68ch, Inter 17–18px / 1.65, objectives first ("By the end you will…"), then chunked sections with numbered key concepts, one supporting original SVG diagram (with a text description), a callout, and a **mini-activity** (choose the clearer of two layout sketches, with immediate feedback).
  - **Notes / resources panel** (right on desktop, tab on mobile): key concepts, glossary, downloadable-resource placeholders labelled "not available in the demo".
  - **Media:** no licensed lesson video exists, so the video slot is a **static poster** (original SVG frame) with a visible note "Demonstration placeholder — no video in this concept". No fake play button, no fake scrubber.
  - **Footer navigation:** Previous (left) / **Mark complete** + Next (right, per CDC), sticky on mobile; completing updates the progress store immediately.
  - **Reading comfort:** body text never on pastel fills; line length capped; headings Sora 600; no justified text; no all-caps body (CDC).

## 10. Assessment interactions (incl. mastery)

- **Evidence:** CDC question rules (one idea per item, random answer positions, plausible same-length distracters, meaningful feedback, MCQ is accessibility-friendly); Brilliant ("what you've mastered and what needs work"); Khan mastery — **not verified this session**.
- **Knowledge check (≥5 MCQ, 4 options):**
  - Native radio group per question inside a `<fieldset>` with `<legend>`; Submit is disabled until a choice is made.
  - After Submit: the chosen option is marked correct/incorrect with **icon + text**, not colour alone; a short explanation appears in an `aria-live` region; then "Next question".
  - A step indicator ("Question 2 of 5") and a final score with a **Strong / Revisit** concept breakdown linking back to lesson sections; "Try again" reshuffles option order.
  - **Distracter quality:** the brief's sample question ("What is the main purpose of user research…") is used as given, but its distracters (brand colours, animations, hosting) are deliberately easy. Per CDC, the other questions use **plausible, same-length distracters drawn from the lesson**. Option order is randomised per attempt but stable within an attempt.
  - Copy: "Practice check · not graded or accredited".
- **Mastery states (demo, brief):** per course/category, derived only from local state:
  - **Not Started** — no lessons completed.
  - **Exploring** — at least one lesson completed.
  - **Practicing** — ≥ 50% lessons or a knowledge check attempted.
  - **Confident** — knowledge check ≥ 80% and ≥ 75% lessons.
  - **Completed** — all lessons done and check passed.
  - Thresholds are LUMORA's own and documented in the README; the UI states "Demo progress, not a measure of competence".

## 11. Instructor presentation

- **Evidence:** MasterClass blocked (nothing used). Domestika only references "industry experts" and a Teachers index; Codecademy and DataCamp show named testimonials and company callouts (avoided).
- **LUMORA:** four fictional instructors (Alex Morgan, Maya Reed, Jordan Lee, Sam Rivera).
  - **Composition:** an editorial row, not identical cards. Each instructor has a different crop ratio and a pull-quote of their teaching philosophy set in Sora, with their category accent as a thin arc behind the portrait.
  - **Content:** name, focus area, short fictional bio, philosophy line, associated courses (computed from `instructorId`), "Explore courses" → instructor filter.
  - **Honesty:** portrait caption "Illustrative portrait · fictional instructor"; no credentials, employers, student counts, ratings or awards.
  - **Diversity:** portraits selected for a range of ages, genders and backgrounds, without stereotyped casting by subject.

## 12. Student progress visualization

- **Evidence:** CDC "positive reinforcement that the user is making progress"; Brilliant mastered/needs-work framing; DataCamp streaks (avoided).
- **LUMORA "See your progress. Keep growing.":**
  - **Progress arcs:** a quarter-to-full circular arc (the lumen motif) for course completion; each arc has a numeric label and `role="img"` with an `aria-label` ("Designing Digital Experiences, 50% complete").
  - **Lesson ticks:** a row of small squares per module, filled when complete.
  - **Path progress:** the station line fill.
  - **Weekly activity:** 7-bar chart of minutes (demo values that update when a lesson is marked complete today), with a goal line and a data table alternative.
  - **Skill categories:** six category rows showing the mastery state label (text, not just colour) with the category's pastel accent as background only.
  - **Milestones:** markers along a horizontal timeline that unlock with achievements.
- **Rules:** progress text is always present beside any graphic; no confetti bursts — completion uses a single arc "fill + glow" (≤ 600 ms) and a short message; reduced motion shows the end state.

## 13. Responsive educational UX (incl. CDC e-learning principles)

**CDC → LUMORA mapping**

| CDC principle (S1/S2) | LUMORA rule |
|-----------------------|-------------|
| Learners know where they are | Breadcrumb + "Lesson n of m" + `aria-current` in curriculum |
| Resume where they stopped | Dashboard "Continue where you left off" from the progress store |
| Next/Back lower right | Footer nav in the reader; sticky bar on mobile |
| Contents menu / numbered pages | Curriculum panel; numbered modules and lessons |
| Chunking, bullets/numbers, white space | Sections ≤ ~150 words, numbered key concepts, generous spacing |
| Short, descriptive tab labels | Dashboard tabs are one word; reader tabs "Contents", "Notes" |
| Conversational, second person, key message first | Lesson copy style guide in README |
| Avoid all-caps and underlines; sparing bold | No all-caps body text; uppercase only for kickers of ≤ 3 words; underline is never used for emphasis, but body links stay underlined for accessibility |
| Alt text; simple accessible tables | Every SVG diagram has a text description; the weekly chart has a table alternative |
| Interactions meet Section 508 | Native controls, keyboard paths, visible focus, WCAG 2.2 AA targets |
| One idea per question; plausible distracters; meaningful feedback | §10 |
| Formative evaluation with ~5 people | QA note: before release, a 5-person hallway test of catalog → lesson → quiz → dashboard is recommended; not performed in this build |

**Breakpoints**

- **320–479 px:** single column; nav = compact lumen mark + search icon + "Start learning" + menu (focus-trapped overlay, scroll lock); catalog filters in a drawer; course cards full-width with cover at 16:9; lesson curriculum and notes as bottom sheets; quiz options as full-width 48px+ targets.
- **480–767 px:** two-column card grid where width allows; dashboard tabs scrollable.
- **768–1023 px:** two-column catalog; lesson reader with notes as a tab; path station line horizontal with scroll-snap.
- **1024–1439 px:** filter bar horizontal; three-column catalog; reader three-pane (contents · column · notes) collapses notes below 1200.
- **1440–2560 px:** content max-width ~1280–1360 px; reading column never widens beyond ~68ch; background dot-grid extends, content does not stretch.
- **Landscape phones:** sticky bars reduce height; sheets cap at 85vh.
- **Global:** no horizontal overflow at 320 px (`minmax(0,1fr)` grids per memory.md lesson from AURUM); touch targets ≥ 44px; `prefers-reduced-motion` honoured; text resizes to 200% without loss.

## 14. Original LUMORA creative direction

### 14.1 Concept — "the learning lamp"

LUMORA feels like a well-lit desk at the start of something new: **warm paper grounds**, **ink-navy text**, and a single **cobalt** light that marks every action and every step of progress. The brand mark — the **lumen** — is a quarter-circle arc of light over a baseline: the moment a lamp is switched on over a page. That arc becomes the progress arc, the path station connector's glow and the completion feedback, so the identity is literally made of progress.

### 14.2 Palette

| Token | Hex | Use |
|-------|-----|-----|
| Paper | `#FAF9F6` | Default page ground |
| White | `#FFFFFF` | Cards, reader column, dialogs |
| Ink | `#202746` | Primary text, dark bands (final CTA, footer) |
| Cobalt | `#3156D8` | **The single primary brand/action colour**: buttons, links, active states, progress fills, focus ring |
| Electric blue | `#4777F5` | **Large/decorative only**: lumen glow, illustration highlights, arcs ≥ 3px on paper |
| Soft blue | `#E8EEFF` | Tech category accent; selected chip fill |
| Violet (secondary) | `#8A70E8` | Decorative secondary (illustration, arc tails); never small text |
| Violet ink (derived) | `#6447C4` | Violet-coloured text when needed |
| Soft violet | `#EDE7FF` | Design category accent |
| Warm yellow | `#FFF0C8` | Business category accent |
| Mint | `#DDF4E9` | Data & AI category accent |
| Soft orange | `#FFE7D4` | Marketing category accent |
| Soft rose (derived) | `#FCE4EC` | Growth category accent (ink 12.12:1, cobalt 5.05:1, muted 5.21:1 on it) |
| Success | `#319B73` | Icons/graphics only |
| Success ink (derived) | `#237A59` | Success text on paper/white |
| Muted (derived) | `#5A6071` | Secondary/meta text (replaces brief `#73798A`) |
| Border | `#E9EAF0` | Decorative hairlines only |
| Field stroke (derived) | `#8A8FA0` | Inputs and meaningful UI boundaries (≥ 3:1 on paper/white) |

**Measured contrast (WCAG 2.x relative luminance, computed this session):**

- **Ink** `#202746`: 13.85:1 on paper, 14.58:1 on white, ≥ 12.1:1 on every pastel.
- **Cobalt** `#3156D8`: 5.78:1 on paper, 6.08:1 on white, ≥ 5.06:1 on every pastel. **White on cobalt 6.08:1** (button text OK at all sizes).
- **Brief muted `#73798A`: 4.13:1 on paper** (4.35:1 even on white; 3.6–3.8:1 on pastels) → **fails AA** for body text. Replaced by **`#5A6071`: 5.96:1 on paper, 6.28:1 on white, ≥ 5.22:1 on every pastel**.
- **Electric blue** `#4777F5`: 3.82:1 on paper → large text (≥ 24px / 18.66px bold) and graphics only.
- **Violet** `#8A70E8`: 3.59:1 on paper → graphics only; **violet ink `#6447C4`** 6.16:1.
- **Success** `#319B73`: 3.29:1 on paper → icons only; **success ink `#237A59`** 4.99:1 on paper, 5.25:1 on white (4.55:1 on mint — use ink text on mint instead).
- **Border** `#E9EAF0`: 1.14:1 → decorative only. **Field stroke `#8A8FA0`** 3.06:1 on paper (WCAG 1.4.11).
- **Cobalt on ink** is only 2.4:1, so on dark bands actions use paper-on-cobalt buttons with a paper outline, and links use a light cobalt tint verified ≥ 4.5:1 at build.
- **Focus ring:** 2px cobalt + 2px paper offset on light; paper ring on ink.

**Rules:** one pastel accent per category, used as a background wash behind that category's icon, cover and chip — never more than two pastels in one viewport outside the category grid; no rainbow gradients; text never sits on electric blue or violet; cobalt is the only "do something" colour.

### 14.3 Typography

- **Display:** Sora Variable, 600/700, for headlines, section titles, course titles, large numerals in progress arcs. Slightly tight tracking (−0.02em) at large sizes.
- **UI and reading:** Inter Variable for navigation, cards, filters, dashboard, and the **lesson reader** (17–18px / 1.65, ~68ch).
- **Numerals:** `tabular-nums` for durations, counts, scores and prices.
- **Scale:** `clamp()` fluid sizes from 320 to 1440 px; hero ~40 → 76px.
- **Delivery:** Fontsource (`@fontsource-variable/sora`, `@fontsource-variable/inter`, already pinned at 5.3.0 in `apps/lumora/package.json`), latin subset, Sora preloaded.

### 14.4 Motifs

- **Lumen mark:** quarter-circle arc (electric-blue → cobalt stroke) over a short ink baseline; the wordmark "lumora" in Sora 600 lower-case with the arc sitting over the "o"s' counters as a single echo (only one arc in the wordmark).
- **Numbered path stations:** 01–04 circles joined by a line that fills with progress (§7).
- **Progress arcs:** circular progress built from the same arc geometry (§12).
- **Dot-grid notebook pattern:** a subtle 24px dot grid (ink at ~6% opacity) on paper bands — the hero, the lesson preview and the dashboard frame — never behind body text blocks.
- **Category symbols:** six original line icons (bracket, pen nib, rising step, scatter dots, megaphone-wave, sprout) at 1.75px stroke.
- **Course covers:** **original SVG compositions generated in code** per course from its id and category: the category pastel as ground, two to four geometric primitives (arcs, grids, steps) placed by a seeded layout, the course number in Sora, and a small category symbol. No two covers are identical; none use stock images or competitor thumbnails.
- **Section markers:** small "02 / Learning paths" kickers with a tiny lumen arc.

### 14.5 Imagery

- **Product UI is real components:** the hero preview, dashboard, lesson reader and quiz are the actual React components in a framed "screen", not screenshots.
- **Licensed Unsplash photos (labelled illustrative) only for:** instructor portraits, journal covers, the philosophy section and community scenes. Natural light, real working contexts (desks, notebooks, studios), no posed "smiling student with laptop" clichés, no visible logos.
- **Everything else is original SVG.**

### 14.6 Motion

CSS-first, short and purposeful: hero headline fade-up (≤ 500 ms); lumen arc draws once on load; cards lift 2px with border shift on hover/focus; category selection cross-fades results (≤ 200 ms); path line fill animates on reveal; drawer slides in; curriculum expands with height transition; quiz feedback icon scales in once; lesson completion = arc fill + soft glow; dashboard tab content cross-fades. Any looping motion has a pause control. `prefers-reduced-motion` removes all transforms and shows end states.

### 14.7 How LUMORA differs from earlier DevEngine designs

| Design | Its system | LUMORA |
|--------|-----------|--------|
| **NEXORA AI** (#002) | Dark graphite, electric lime actions, neural-sphere canvas, Space Grotesk + Inter + mono | Light warm paper, cobalt actions, no canvas/3D; shares only Inter as a UI face, used here for long-form reading |
| **AURUM** (#006) | Navy/ivory fintech ledger, mint single accent, UI-only imagery, **Sora** display + Public Sans | Shares Sora display — differentiated by Inter body, warm paper (not cool ivory/navy panels), six category pastels, photography for people, and arc/station motifs instead of a ledger grid. AURUM's dark navy surfaces are not used; ink appears only in the final CTA and footer |
| **PULSEFORM** (#008) | Charcoal/carbon, lime, Barlow Condensed uppercase, level-meter bars, athletic tone | Light, rounded, sentence-case, encouraging; progress as arcs and stations, not meters |
| **MONOGRAPH** (#004) | Experimental type specimen, Archivo width axis, cobalt `#304CFF` signature on grey paper with a signal-orange accent | Both use a cobalt — LUMORA's `#3156D8` is deeper and used as a calm functional action colour, not a typographic poster accent; no width-axis display type, no index/mono layer, no signal orange |
| **VELORA** (#003) | Luxury fashion, Bodoni Moda, oxblood, editorial restraint | Geometric sans, friendly product UI, no luxury signals |
| **VESTORA** (#009) | Ivory/limestone architectural register, Instrument Serif + Manrope, forest slate, schematic map | Sans-only system, cobalt + pastels, learning-product UI; no serif, no plan drawings |
| SAVORÉ, AEROLUX, FORMA | Warm serif hospitality / travel / architecture | No serif display, no earthy accent palette |

### 14.8 How LUMORA differs from the references

| Reference | Their pattern | LUMORA |
|-----------|---------------|--------|
| Coursera | Audience nav, goal selector, partner logos, certificates, outcome statistic | Curiosity prompts, no partners, no certificates, no statistics |
| Codecademy | Rotating-word hero, employer logos, career/skill/certification typed paths, code editor | Static headline with lumen arc, no logos, paths as station lines, no fake editor |
| edX | Institution-led cards, programme types, degrees | Instructor-led fictional catalog, single course type + paths |
| DataCamp | Business-first hero, XP, streaks, learner counts | Learner-first hero, no XP/streaks/counts, gentle weekly goal |
| Skillshare paths | Dense tile grid of path titles + counts | Four paths with full model (prereqs, outcomes, project) on a station line |
| Brilliant | AI tutor persona, accreditation badges | No tutor persona, no badges; "Strong / Revisit" concept feedback |
| Domestika | Creative community claims, Plus certificates | Labelled illustrative community, no certificates |
| Khan Academy, MasterClass, Skillshare home, Uiverse, Nicelydone | Not observed | Nothing derived |

### 14.9 Open decision for the lead

The brief's tagline "Learn Without Limits." matches Coursera's live hero headline. Options: (a) keep it as mandated, accepting a generic-phrase overlap; (b) use it as a secondary line under the brief's statement; (c) ask the user. This research recommends (b) or (c). No other brief copy matched any page read this session.

## 15. Asset sourcing and licensing decisions

- **Photography — Unsplash License only, verified per photo page.** Before download, each image's Unsplash page is opened to confirm it is under the Unsplash License (not Unsplash+), and photographer, URL and licence are recorded in `ASSET_CREDITS.md` under `## lumora`. Used only for instructor portraits, journal covers, philosophy and community imagery, each captioned or labelled "illustrative". As with earlier designs, Unsplash photos should not be redistributed unmodified in a paid download; ship placeholders or confirm before selling.
- **Instructor portraits:** real photographs of unknown people represent fictional instructors, so each is captioned "Illustrative portrait · fictional instructor" and no real name, employer or credential is attached. Avoid recognisable public figures.
- **Fonts:** Sora and Inter, both SIL Open Font License 1.1, self-hosted via Fontsource (already pinned in `apps/lumora/package.json`).
- **Original SVG:** lumen mark and wordmark, category icons, course covers (generated in code), path stations, progress arcs, lesson diagrams, video poster, dot-grid pattern, achievement badges, completion illustration — all drawn for LUMORA.
- **No competitor assets:** no course thumbnails, screenshots, logos, icons, illustrations, copy, course names, instructor names or code from any reference.
- **No lesson video:** no licensed video exists, so the lesson player shows a poster with a "Demonstration placeholder" note; no third-party embeds (YouTube/Vimeo).
- **No third-party scripts:** no analytics, chat, LMS or payment embeds.
- **Fictional data:** courses, lessons, instructors, paths, projects, quiz content, progress, achievements and plans are invented; prices are labelled illustrative; achievements are "demo badges".
- **No fabricated credibility:** no learner counts, ratings, reviews, testimonials, completion statistics, partner/employer logos, accreditation, certificates or awards.
- **Disclosure:** the brief's concept disclosure appears in the footer and FAQ, plus the standard DevEngine licence notice.

## 16. Reference matrix

| Reference (specific item) | Observed principle | Original LUMORA transformation |
|---------------------------|--------------------|--------------------------------|
| 21st.dev — "inputs, dialogs" primitives | Compose UIs from accessible primitives | Own `Dialog`/`Drawer`, `SearchField`, `Tabs`, `RadioGroup` components |
| Uilora listing | One promise, one action | Each section has one headline, one line, at most two CTAs |
| Uilora templates | Startup page anatomy (value, features, pricing, sign-up) | Used only as a completeness check; LUMORA's order follows the learning journey |
| Kexsio — no Education category | Collection gap | EdTech design adds category range |
| Design Spells — tactile moments ("Sudoku a Day" sheets, "Gentler Streak" picker) | Feedback at moments of commitment | One completion arc animation; bottom sheets on mobile |
| SceneAI — gallery/hero prompt titles | Hero as a stage | Hero stage is the real product UI, not an effect |
| Coursera home — goal selector, trending chips | Route by intent | Curiosity prompts that pre-set filters |
| Coursera Campus — grouped "Included / Not included" rows | Text-explicit comparison | Grouped plan comparison with text + icon cells |
| Brilliant — mastered / needs work | Diagnostic feedback over a single score | "Strong / Revisit" breakdown after the check |
| Skillshare paths — sequential curated classes, count + duration | A path is an ordered promise | Station line with computed duration and full path model |
| Domestika — facets by area/software/teacher; project-based | Many doors into one catalog | Search across title/category/instructor/topic/skills; project output on every course |
| Codecademy — type/level/duration cards; animation pause control | Scannable metadata; controllable motion | Card meta row; pause button for any loop |
| edX — subject tabs, programme-type label | Subject-first filtering | Category chips with computed counts; form distinguishes paths from courses |
| DataCamp — short video broken by exercises | Alternate concept and practice | Concept → mini-activity rhythm in the reader |
| CDC Essentials — location feedback, resume, Next/Back, chunking | Learner always oriented | Breadcrumb, lesson n of m, Continue card, footer nav |
| CDC Essentials — question rules | Fair, useful assessment | One idea per item, plausible distracters, explanations, shuffled options |
| CDC Essentials — formative evaluation (~5 people) | Test before release | 5-person walkthrough recommended in QA notes |

## 17. What we will not copy

- Coursera's audience nav, goal-selector wording, partner logo strip, outcome statistics or hero layout (and the tagline overlap is flagged, §14.9).
- Codecademy's rotating "/skills" headline device, typed path taxonomy names ("Career path", "Skill path", "Certification path") or editor layout.
- DataCamp's XP, streak or learner-count mechanics.
- Brilliant's tutor persona, canvas framing or trust badges.
- Skillshare's path titles, tile grid or "hand-picked, sequential" wording.
- Domestika's "What to expect" list or certificate framing.
- edX's institution-led card design or programme taxonomy.
- Khan Academy's mastery level names and point model (not verified this session and deliberately not reused).
- Any reference's course names, instructor identities, imagery, thumbnails, icons, colours as a system, copy or source code.
- SceneAI prompt text or titles (including "Lumenix"), Uilora template styles, Kexsio templates, Design Spells interactions as literal recreations.

## 18. Open items

- Lead decision on the tagline (§14.9).
- Light cobalt tint for links on ink to be verified ≥ 4.5:1 at build.
- Formative 5-person walkthrough recommended (CDC) but not part of this build's QA.
