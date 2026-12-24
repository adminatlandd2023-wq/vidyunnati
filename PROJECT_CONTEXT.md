# Learning & Development Platform — Project Context

**Status:** Discovery / requirements refinement  
**Project name:** Vidyunnati  
**Document purpose:** Living record of requirements, decisions, assumptions, and open questions. Update this document as the scope is clarified.

## 1. Vision

Build a premium-looking learning and development website where subscribed or invited users can sign in and learn about a wide range of topics. The platform will share practical knowledge with the world, with a design that feels professional, polished, and distinctive. Visual quality is the highest initial priority; content depth can be refined iteratively.

## 2. Brand and visual direction

- **Logo direction for V1: wordmark only.** Use a distinctive typographic `VIDYUNNATI` wordmark without a separate icon or symbol for now; a standalone symbol can be considered in a later brand iteration.
- **Wordmark treatment selected:** a blend of bold and elegant typography, with subtle custom letter treatments. The result should feel confident and premium without becoming ornate or difficult to read.
- **Chosen brand name: VIDYUNNATI.** The user approved and locked this name on 2026-12-02. It is a coined fusion inspired by Sanskrit *Vidya* (knowledge/learning) and *Unnati* (elevation, progress/advancement). The intended brand idea is advancement and elevation through knowledge. This is a constructed brand name, not a claim that “Vidyunnati” is a standard Sanskrit dictionary word.
- **Naming direction selected:** Invented, premium, one-word brand (Option A). The name should feel distinctive and globally usable rather than describing the service literally. The selected spelling is `Vidyunnati`.
- **Brand personality selected:** A blend of intellectual/timeless (wisdom, enlightenment, knowledge, prestige) and minimal/luxurious (short, elegant, globally appealing).
- **Linguistic direction selected:** Meaningful Sanskrit-derived words with a beautiful underlying meaning, adapted into a contemporary, globally pronounceable brand name. The Sanskrit origin may be recognisable, but the finished name should still feel modern, premium, and accessible internationally.
- **Core brand meaning selected:** A blend of (1) elevation and personal transformation, and (2) sharing knowledge to empower others. The name should evoke people rising, growing, or improving through knowledge that is shared generously.
- **Brand scope selected:** A broader knowledge-sharing and human-development brand, not an identity limited to education or courses. The name should remain relevant if the platform expands into other ways of sharing knowledge and helping people develop.
- **Brand line / guiding idea:** “Elevate lives through the power of shared knowledge.” This expresses the user-selected combination of personal elevation and empowering others by sharing knowledge. Per the V1 identity decision, do not place a tagline alongside or inside the logo/wordmark; the brand line may appear elsewhere in website copy and marketing content.
- **Name construction selected:** Fuse and adapt two Sanskrit concepts or roots: one expressing elevation/growth and another expressing knowledge, learning, sharing, or empowerment. The final form should be a smooth, modern, invented single word; the source concepts and intended meaning should remain intact even if the roots are not immediately recognisable.
- **Sound/length preference:** No fixed syllable count or word length. A short, strong name or a more flowing three-syllable name is acceptable, provided it is premium-sounding, elegant, easy to pronounce internationally, and memorable.
- **Pronunciation preference:** Balanced global pronunciation. Preserve a subtle Sanskrit identity, but keep spelling and pronunciation intuitive for international audiences; a small amount of unfamiliarity is acceptable if the name remains easy to say.
- **Naming constraint:** Use standard English/Latin characters only; no Sanskrit diacritics or special characters. The user selected `vidyunnati.in` as the intended domain and plans to register/reserve it. Domain availability, registration, renewal pricing, and trademark/company-name conflicts have not been independently verified; do not describe the domain as secured until registration is complete.
- **Overall design:** Premium, professional, very polished; avoid unnecessary product features or visual clutter.
- **Theme:** Dark mode.
- **Accent:** Reddish-pink highlights/accents.
- **Typography direction:** Prioritise a premium, professional, highly readable type system over using any particular font. Avega is inspiration/reference only, not a requirement; the supplied italic Avega files may be ignored if a better pairing is identified. Choose a considered display/heading face and a highly legible body/UI sans-serif, with consistent weights, spacing, and responsive sizing.
- **Responsive targets (confirmed):** Mobile below 768px; tablet from 768px through 1199px; desktop at 1200px and above. Adapt primarily to viewport width, not viewport height.

## 3. Course experience

The course area should be documentation-first, using a structure similar to Microsoft Learn documentation:
- Primarily text and headings.
- Flow charts and diagrams.
- Images.
- Embedded YouTube videos.
- Clear navigation between course topics and sections.

Reference layout supplied by the user:  
https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-text

No AI features or download options are required for the initial release.

### Course hierarchy in V1
- Selected structure: **Course → Modules → Lessons**.
- Each course is organised into modules, and each module contains lessons. The same hierarchy should be used consistently across all nine initial courses.

### Lesson content components in V1
- Lessons must support: text, headings, images, embedded YouTube videos, flowcharts/diagrams, tables, and code snippets.
- **Code snippet presentation:** syntax highlighting, line numbers, and a copy-code button.
- Also include editorial callout components for **tips**, **warnings**, and **important notes**. These should have a consistent visual language that fits the premium dark theme and reddish-pink accents.
- **Interactive examples and quizzes are excluded from V1.**

### Lesson-reading interface in V1
- Selected layout: a premium three-panel documentation interface combining the Microsoft Learn-style structure with additional contextual information.
- **Left panel:** expandable course navigation showing modules and lessons.
- **Centre panel:** primary lesson-reading area for text, diagrams/flowcharts, images, and embedded YouTube videos.
- **Right panel:** table of contents for the current lesson plus useful course/lesson context and learning-progress information. Keep this panel restrained and useful rather than crowded.
- **Lesson-to-lesson navigation:** show **Previous Lesson** and **Next Lesson** controls at the bottom of each lesson, in addition to the left navigation sidebar. These provide a direct sequential-learning path without requiring the learner to return to the sidebar. Opening another lesson through these controls starts the new lesson at the top. The existing lesson-completion confirmation remains separate and continues to offer **Next Lesson** and **Back to Course** actions; lessons do not auto-advance. Exact first/last-lesson edge-state behaviour can be finalised during implementation.
- **Lesson table of contents:** generate it automatically from lesson headings in the right-hand panel and highlight the currently active section as the learner scrolls.
- **Left navigation state while reading:** automatically expand the current module, highlight the active lesson, and keep other modules collapsed by default; learners may expand another module to navigate.
- **Lesson media behavior:** YouTube videos use a thumbnail and play control; load the embedded player only after the learner clicks. Lesson images remain static at their displayed size and do not open a lightbox in V1.
- **Code-block line handling:** preserve code formatting without automatic line wrapping; long lines are accessible through horizontal scrolling. Retain syntax highlighting, line numbers, and the Copy Code control.
- **Wide tables and diagrams:** preserve their original dimensions and technical readability; allow horizontal scrolling within the content area on narrow screens rather than shrinking them to fit.
- **Lesson completion trigger:** learners explicitly click **Mark as Complete**; reaching the bottom of a lesson does not automatically mark it complete.
- **Desktop right-panel behavior:** sticky; it remains visible while the central lesson content scrolls. The panel should remain restrained and useful rather than crowded.
- **Mobile and tablet behavior:** the left course navigation and right contextual panel each open as separate slide-out drawers. The lesson remains the primary full-width view; the right drawer is hidden until requested. Tablets use the same drawer model rather than a cramped three-column layout. The authenticated mobile navigation uses a compact wordmark and a hamburger menu that opens a slide-out navigation drawer; no bottom navigation bar is required.

### Responsive navigation and documentation behavior
- **Viewport breakpoints:** mobile below 768px; tablet 768px–1199px; desktop 1200px and above. The layout should adapt primarily to viewport width rather than height.
- **Mobile authenticated navigation:** show a compact wordmark and hamburger control; the hamburger opens a slide-out navigation drawer. Do not add a bottom navigation bar in V1.
- **Breadcrumbs:** show breadcrumbs consistently on authenticated course and lesson views, e.g. `Dashboard > Courses > Angular > Components > Lifecycle Hooks`, to keep hierarchy and location clear.
- **Wide tables and diagrams:** allow horizontal scrolling in the content area on mobile/tablet; preserve source dimensions and readability rather than scaling technical material down.
- **Accessibility refinement:** the user selected a visual-design-first approach for V1 and deferred a dedicated accessibility refinement pass. This is a prioritisation decision, not a request to deliberately make controls unusable; use sensible semantic HTML and native control behaviour where practical, while treating a formal accessibility audit and deeper refinement as later work.

### Post-login dashboard in V1
- **After successful login:** Show a brief, branded Vidyunnati splash/transition screen, then take the user to the Learning Dashboard. The selected splash treatment is the uppercase `VIDYUNNATI` wordmark, the brand line “Elevate lives through the power of shared knowledge,” and an elegant, restrained background animation. Keep it brief; exact duration and motion will be tuned during implementation.
- **Dashboard navigation:** Use a top navigation bar. Place the `VIDYUNNATI` wordmark on the left; provide **Dashboard** and **Courses** navigation, an admin-only **Users** entry, and a profile menu on the right. The Users entry must only be visible to the Admin account.
- **Dashboard sections (approved):** a personalised first-name greeting (for example, “Welcome back, Kshitiz”), course cards with learning progress, a **Recently accessed courses** section, and a clear overview of learning progress. Keep the layout premium and uncluttered.
- Recently accessed courses are tracked locally in browser `localStorage`, separately for each account. This is a convenience feature and does not constitute login/activity tracking; no central activity log or server-side tracking is included.
- **Authenticated Courses catalogue (approved):** use the same category grouping, ordering approach, and course-card visual language as the public homepage catalogue. Retain the four approved categories and the featured-plus-compact-card hierarchy; do not insert a separate selection step. Selecting a course opens its dedicated course overview page. The public homepage's marketing sections, pricing, contact content, and non-functional **Explore Course** links are not part of the authenticated catalogue.
- **Course overview page (confirmed):** show the course description and module list, with a prominent **Continue Learning** action. Display the agreed learning-progress indicators on this page. Continue Learning opens the first lesson for a learner new to that course, or resumes their last visited lesson for that course.

### Learning progress in V1
- Learners can mark individual lessons as complete.
- Completion state and progress indicators persist in browser storage (for example, `localStorage`).
- **Dashboard progress presentation:** Show both percentage completion and completed lessons / total lessons for each course (for example, `65%` and `13 / 20`), using elegant, visually refined progress bars that reinforce the premium design.
- Progress is local to the browser/device and is not synchronised across devices or stored centrally.
- Treat progress as learning-state functionality, separate from login/activity tracking, which remains excluded from V1.
- Lesson bookmarking/favourites are excluded from V1.
- **After lesson completion:** Show a completion confirmation with two explicit actions: **Next Lesson** and **Back to Course**. Do not automatically advance to the next lesson.
- **Continue Learning behavior:** From a course overview page, the action opens the first lesson when the learner has not visited any lesson in that course. Otherwise, it resumes the most recently visited lesson in that course. Store the last-visited lesson locally per learner account and per course in browser `localStorage`; this is learning-navigation state, not login/activity tracking.

### Lesson media and asset management
- **Selected approach: hybrid (Option C).** Keep essential lesson assets in the GitHub repository and use external sources where appropriate. The repository should contain assets that need dependable versioning and should travel with the course content; external URLs may be used when they are appropriate and reliable.
- The exact criteria for choosing a local asset versus an external reference, including handling of licensing, attribution, and broken links, will be finalised during implementation.

### Course content authoring and storage
- **Selected approach: Markdown files (`.md`) stored separately for each lesson.** Course authors should be able to create, review, and revise lesson content without editing Angular component code.
- The Angular application will load and render the lesson Markdown as static content. The rendering pipeline must support the agreed lesson components: headings and prose, images, YouTube embeds, diagrams/flowcharts, tables, code fences with syntax highlighting and line numbers, copy-code controls, and tip/warning/important-note callouts.
- Keep lesson content and its supporting media assets organised by course/module/lesson so the content library remains maintainable as it grows. Exact folder conventions and Markdown extensions/components will be finalised during implementation.

### Initial course catalogue

1. Angular
2. C#
3. Toastmasters
4. PC building
5. PC components in detail
6. Bike maintenance — Yamaha R15 V3, 2020 BS6
7. Bike maintenance — TVS Jupiter 110 Drum Alloy, 2026 (user-provided model description; exact variant nomenclature to confirm)
8. Car maintenance — Hyundai Creta SX(O) Diesel Automatic, 2020
9. Health — Gym workouts

The assistant will draft the initial course content for user review and subsequent updates.

## 4. User and admin access — Version 1

### Seeded accounts
Version 1 will contain exactly three preconfigured accounts. The username and password are identical for each account:

| Username | Password | Intended role |
|---|---|---|
| `kshitiz` | `kshitiz` | Learner |
| `ksaroj` | `ksaroj` | Learner |
| `sahuf` | `sahuf` | Admin |

- No self-registration or account provisioning interface.
- No user creation, editing, deletion, deactivation, password reset, or other account-management actions in V1.
- No login/activity tracking or activity history in V1.
- The admin account (`sahuf`) has access to all areas of the website, including all course pages and the admin Users page.
- Learner accounts (`kshitiz` and `ksaroj`) have complete access to all nine courses; there is no course-level assignment or restriction in V1. They must not be able to access the admin Users page.
- The Users page is read-only.
- **Login form (V1):** username and password fields, a show/hide password toggle, and a **Login** button. There is no Remember Me option, self-registration, forgot-password flow, or account recovery interface in V1.
- **Post-login splash (confirmed):** Following successful demo authentication, show the uppercase `VIDYUNNATI` wordmark, the brand line “Elevate lives through the power of shared knowledge,” and an elegant, restrained background animation, then transition to the Learning Dashboard. Keep the splash brief; determine exact duration and motion during implementation.
- The Users page displays exactly these columns: **First name, Last name, Email, Date joined, Username, Role**.
- Do not display passwords or last-active/activity information.
- Seed user records (date joined is supplied at month-level precision):

| First name | Last name | Email | Date joined | Username | Role |
|---|---|---|---|---|---|
| Kshitiz | Panthi | kshitizpanthi@gmail.com | 2023-05 | `kshitiz` | Learner |
| Saroj | Khatri | ksarojkhatri@gmail.com | 2023-03 | `ksaroj` | Learner |
| SA | HUF | adminatlandd2023@gmail.com | 2023-03 | `sahuf` | Admin |

**Prototype/security boundary:** These are demonstration credentials only. A GitHub Pages static Angular app cannot securely protect content or roles because client-side code and bundled credentials can be inspected or bypassed. This is acceptable only as a visual/functional prototype with no sensitive or paid content; genuine authentication and private access control would require a trusted backend or authentication provider later.

## 5. Public landing page, subscription and access model

### Public landing page (no login required)
- The home/landing page must be accessible without credentials so prospective learners can evaluate the platform before requesting access.
- **Page structure:** one continuous, premium, carefully structured scrolling landing page for V1, rather than separate Home, Courses, Pricing, and Contact pages. Organise the sections into a coherent narrative and use in-page navigation/scrolling where appropriate.
- **Approved homepage section order (Question 61):** (1) Hero and brand introduction, (2) Why Vidyunnati, (3) three featured courses, (4) complete course catalogue grouped by category, (5) subscription pricing, (6) contact / access request, and (7) footer. Keep this sequence as the default V1 landing-page flow; visual refinements may adjust spacing and transitions without changing the overall narrative.
- **Why Vidyunnati section (approved):** present three pillars: **Knowledge Without Boundaries** (knowledge across multiple disciplines, from technology and engineering to communication and health), **Learning With Clarity** (structured courses and thoughtfully organised lessons using diagrams, illustrations, and videos), and **Growth Through Knowledge** (turn shared knowledge into continuous personal and professional development). Use premium cards with distinctive abstract visuals, subtle gradients, and restrained hover interactions.
- It should present high-level information about the courses, subscription pricing, and contact information.
- The public page is informational; course lessons and the signed-in learning experience sit behind the prototype login UI.
- **Contact channel:** Email.
- **Contact email:** `adminatlandd2023@gmail.com`.
- The public page should make it clear that prospective learners can email this address to request access.
- The homepage uses a curated layout with featured courses first, followed by category-based sections (Technology, Automotive, Communication, and Health & Fitness). The user has no preferred featured courses; featured selections may be chosen randomly rather than prioritised by a fixed subject preference.
- Include a separate **Login** link in the top-right area of the public homepage navigation, distinct from the primary **Start Learning** CTA.
- The primary **Start Learning** CTA scrolls to the pricing and contact section.
- **Homepage hero direction:** combine an aspirational message about knowledge-driven personal elevation and transformation with a clear statement that Vidyunnati is a premium, global learning and knowledge-sharing platform.
- Public course cards show the course title, short description, a relevant visual, module count, and a subtle **Explore Course** link. For V1, **Explore Course is intentionally non-functional**: clicking it does nothing and does not navigate to a preview or login page.

### Subscription and learner access
- **Intended subscription price:** USD 800 per learner per month.
- Each learner subscription provides complete access to the entire course catalogue; there are no course-level tiers or restrictions.
- **Future catalogue additions are included:** the USD 800/month per-learner subscription covers all current courses and every new course added to Vidyunnati in the future, without a separate course fee or add-on tier.
- The initial three seeded accounts remain as specified in Section 4. The price is the intended commercial model, not a payment feature in V1.
- **V1 implementation boundary:** no payment checkout, billing integration, subscription verification, or automatic expiry is included in the static prototype. The prototype login does not enforce payment status.

## 6. Initial technical and deployment direction

- **Frontend framework:** Angular preferred, primarily for maintainability by the user.
- **Initial application type:** Simple static website; no database or cloud connections required at the outset.
- **Course content source:** Separate Markdown (`.md`) file for each lesson, kept outside Angular page/component source so lesson authoring remains content-focused.
- **Source control:** GitHub.
- **Hosting:** GitHub Pages.
- **Deployment:** GitHub Actions workflow to publish the site.
- **Custom domain:** User will point the domain to GitHub Pages after the site passes review.

## 7. Proposed delivery sequence

1. **Requirements refinement:** Clarify the product, audience, brand, access model, course structure, admin capabilities, and technical constraints. Decide the name.
2. **Build:** Create the Angular static website and GitHub Pages deployment workflow.
3. **Review:** User reviews the deployed experience and requests changes.
4. **Domain setup:** User configures the custom domain after approval.

## 8. Confirmed vs unresolved

### Confirmed decisions
- **Version 1 is a static prototype (Option A):** simulated login and seeded demo accounts; no real authentication, backend, database, cloud service, or cross-device data sharing.
- Exactly three accounts are seeded: `kshitiz`, `ksaroj`, and `sahuf`; each account's password matches its username.
- Both learners have complete access to every course; `sahuf` has access to all areas, including the read-only Users page.
- The intended subscription price is USD 800 per learner per month, with complete access to all current courses and all future courses added to the platform. No payment or subscription enforcement is included in the static V1 prototype.
- The brand should be broad enough to support a global knowledge-sharing and human-development platform beyond the initial course catalogue.
- A public, no-login landing page will show high-level course information, subscription pricing, and contact information so prospects can review the offering before requesting access. Contact channel is email: `adminatlandd2023@gmail.com`. The primary **Start Learning** CTA scrolls to the pricing and contact section; a separate **Login** link appears in the top-right area of the public homepage navigation.
- The public homepage is one continuous, premium, structured scrolling landing page in V1; do not split Home, Courses, Pricing, and Contact into separate pages.
- No account-management capabilities or user-activity tracking in V1.
- `sahuf` is the admin account; `kshitiz` and `ksaroj` are learner accounts. The admin has access to all website areas, including courses and the read-only Users page; learners cannot access the Users page.
- The authenticated Courses catalogue reuses the public catalogue's category grouping and visual structure. Course selection opens the course overview directly; no intermediate navigation step is added.
- The course overview page shows the description, module list, course progress, and a **Continue Learning** action.
- The dashboard structure is confirmed: personalised greeting, course cards, recently accessed courses, and learning progress.

### Confirmed from the initial brief
- Documentation-style learning experience.
- Dark theme with reddish-pink accents.
- Avega was supplied as typography inspiration only; the final font family/pairing is open and should be selected for premium visual quality and readability.
- Responsive support for mobile, tablet, and desktop.
- Angular preference.
- GitHub + GitHub Actions + GitHub Pages deployment preference.
- Nine initial course areas listed above.
- An admin-only, read-only Users page is required, showing First name, Last name, Email, Date joined, Username, and Role; login/activity history is excluded from V1.
- No AI features or download options in the initial scope.
- After login, learners should land on a premium learning dashboard with a welcome area, course cards, recently accessed courses, and learning progress; keep the layout visually rich but uncluttered.
- Course content follows a consistent **Course → Modules → Lessons** hierarchy.
- Lesson completion is functional: learners can mark lessons complete, and completion/progress persists in browser storage, keyed by learner account. This is local to the browser/device, not server-synchronised, and is separate from excluded login/activity tracking.
- The lesson-reading interface uses a three-panel documentation layout: expandable course/module/lesson navigation on the left, the lesson content in the centre, and a right rail with the current lesson table of contents plus contextual course information and progress. On desktop, the right rail remains sticky while the central lesson content scrolls. On mobile and tablets, the left navigation and right-side panel each become separate slide-out drawers; the lesson content remains the primary view, and the right drawer stays hidden until requested. Tablets use the same panel behaviour as mobile rather than retaining a compact persistent navigation rail or a narrowed three-panel layout. Global or in-course search is explicitly excluded from V1. Lesson bookmarking/favourites are explicitly excluded from V1.

- Clicking a course card opens a dedicated course overview page containing the course description, module list, and a **Continue Learning** action.
- After a learner marks a lesson complete, show a completion confirmation with **Next Lesson** and **Back to Course** actions; do not automatically advance.
- On the dashboard, show both course completion percentage and completed/total lesson counts, supported by elegant, premium-looking progress bars.
- Show the same learning-progress indicators consistently in all three places: dashboard course cards, individual course overview pages, and the right-hand lesson panel. Use percentage, completed/total lesson count, and elegant premium progress bars.
- **Continue Learning behavior:** For a learner new to that course, open its first lesson; otherwise resume the last visited lesson for that learner in that course. Persist the last-visited lesson locally per learner account and per course using browser `localStorage`. This is learning-navigation state, not login/activity tracking.

### Open questions to resolve
- How will paid subscription status be represented in a future production version? (Payment enforcement is excluded from the V1 static prototype.)
- **Naming clearance still required:** The earlier preliminary collision scan identified other names to avoid (see Change log). No comprehensive domain, company-name, or trademark clearance has been completed for Vidyunnati. The chosen name is the project decision, but legal and domain checks should be completed before public launch.

## 9. Current technical boundary to validate

With GitHub Pages alone:
- Static files can be hosted and delivered publicly.
- Client-side routes and UI can be implemented in Angular.
- A demo login and role-based page visibility can be simulated, but credentials and role checks embedded in frontend code are visible and can be bypassed; they do not provide secure access control.
- V1 has no login logging or activity tracking.

A production-grade private membership system would require an authentication/backend service or another trusted server-side component. This can remain outside the initial prototype if that limitation is explicitly accepted.

---

## Change log

- **2026-12-02:** User clarified that Avega is inspiration only, not a required font. Select whichever typographic pairing makes the site feel most premium and professional while preserving excellent readability; a refined display/heading face may be paired with a clean body/UI sans-serif. The supplied italic Avega files need not be used.

- **2026-12-02:** User confirmed a balanced pronunciation approach (Option C): preserve a subtle Sanskrit identity while keeping the name intuitive to pronounce internationally.

- **2026-12-02:** User selected Markdown files (`.md`) stored separately for each lesson as the course-content authoring format (Option A), keeping lesson content independent of Angular component code.
- **2026-12-02:** User confirmed progress should appear in all three locations (Option C): dashboard course cards, course overview pages, and the right-hand lesson panel, consistently showing percentage and completed/total lessons with premium progress bars.
- **2026-12-02:** User confirmed recently accessed courses should appear on the post-login dashboard and be tracked locally per account in browser `localStorage`. This is a learning convenience feature, not login/activity tracking.

- **2026-12-02:** User explicitly excluded lesson bookmarking/favourites from V1 (Option C).

- **2026-12-02:** User selected the lesson-reading layout as a combination of the Microsoft Learn-style three-part documentation layout and the richer premium layout: left expandable course navigation, central lesson content, and a right-side table of contents with contextual course information and progress. User also selected a sticky desktop right panel that remains visible while the central lesson content scrolls.
- **2026-12-02:** Created initial project context from the user's first brief.
- **2026-12-02:** User selected **Option A: prototype**. Version 1 will simulate login and admin data, with browser-local persistence only; real authentication and cross-device sharing are out of scope.
- **2026-12-02:** User narrowed V1 to exactly three seeded accounts (`kshitiz`, `ksaroj`, `sahuf`), with each password matching its username. No account-management features or user-activity tracking; admin gets a read-only user-list view.
- **2026-12-02:** User confirmed `sahuf` is the admin; `kshitiz` and `ksaroj` are learners.
- **2026-12-02:** User supplied the exact three profile records and confirmed the Users page columns: First name, Last name, Email, Date joined, Username, and Role. Dates are retained as `YYYY-MM` because only month-level precision was provided.
- **2026-12-02:** User confirmed that the admin (`sahuf`) must have access to all areas of the website, including courses and the Users page; learner accounts do not get access to the Users page.
- **2026-12-02:** User confirmed both learner accounts receive complete access to all courses and stated the intended subscription price is USD 800 per learner per month. Payment and subscription enforcement are not part of the V1 static prototype.
- **2026-12-02:** User added a public, no-login landing page requirement. It must show high-level course information, subscription pricing, and contact information so prospective learners can review the offering before reaching out to request access.
- **2026-12-02:** User specified email as the contact channel and `adminatlandd2023@gmail.com` as the public contact address for prospective learners.
- **2026-12-02:** User selected an invented, premium one-word brand direction for the platform name.
- **2026-12-02:** User chose a brand personality blending intellectual/timeless qualities with minimal/luxurious qualities.
- **2026-12-02:** User selected a Sanskrit-inspired linguistic direction, with subtle Indian heritage and global appeal.
- **2026-12-02:** User clarified that the name should be meaning-driven: a Sanskrit-derived word with a beautiful underlying meaning, adapted into a modern brand name.
- **2026-12-02:** User selected a combined brand meaning: elevation/personal transformation (B) and sharing knowledge/empowering humanity (D).
- **2026-12-02:** User chose to combine two Sanskrit concepts/roots, one related to elevation and one related to knowledge or sharing, to form a distinctive brand name. The roots should be fused and adapted into a smooth, modern invented word rather than kept as an obvious compound.
- **2026-12-02:** User accepted either a short/powerful or elegant/flowing sound and length; global pronunciation, memorability, and premium character matter more than a fixed syllable count.
- **2026-12-02:** User confirmed the brand name must use standard English/Latin characters only, with no Sanskrit diacritics or special characters. They do not require a specific domain extension; any reputable, reasonably priced extension may be considered, with registration and renewal cost checked for shortlisted names.
- **2026-12-02:** User selected a broad brand scope: the platform should be positioned as a global knowledge-sharing and human-development brand that can grow beyond education courses.
- **2026-12-02:** User selected the post-login learning dashboard (Option A): a premium welcome screen, course cards, recently accessed courses, and learning progress, with minimal clutter.
- **2026-12-02:** User selected functional lesson progress (Option A): learners can mark lessons complete, and completion state persists in browser storage. This is local to the browser/device and is distinct from login/activity tracking, which remains excluded from V1.
- **2026-12-02:** User selected the course hierarchy **Course → Modules → Lessons** (Option A), to be used consistently across the initial catalogue.

- **2026-12-02:** User confirmed the right-hand lesson panel should be sticky on desktop, remaining visible while the central lesson content scrolls.
- **2026-12-02:** User selected the mobile lesson layout (Option A): the left course navigation and the right-side table-of-contents/context panel each become separate slide-out drawers, keeping the lesson content as the primary mobile view.

- **2026-12-02:** User selected the tablet lesson layout (Option A): both the left navigation and right-side contextual panel use separate slide-out drawers, matching the mobile behaviour.

- **2026-12-02:** User explicitly excluded search functionality from V1 (Option C); no global or course-level search will be implemented initially.

- **2026-12-02:** User selected a dedicated course overview page (Option A) as the entry point from each course card. It will show the course description, modules, and a **Continue Learning** button.
- **2026-12-02:** User selected Continue Learning behavior (Option C): open the first lesson for a learner who has not yet visited a lesson in that course; otherwise resume that learner's most recently visited lesson in the course. Store the last-visited lesson locally per learner account and course in browser `localStorage`; this is learning-navigation state, not login/activity tracking.

- **2026-12-02:** User selected the lesson-completion flow (Option C): after marking a lesson complete, show a completion confirmation with both **Next Lesson** and **Back to Course** actions.
- **2026-12-02:** User selected both course completion percentage and completed/total lesson count for dashboard progress (Option C), with elegant, premium-looking progress bars.
- **2026-12-02:** User selected lesson content Option C: lessons will support text, headings, images, embedded YouTube videos, flowcharts/diagrams, tables, code snippets, and tip/warning/important-note callouts. Interactive examples and quizzes are excluded from V1.
- **2026-12-02:** User selected code-snippet presentation Option A: syntax highlighting, line numbers, and a copy-code button.
- **2026-12-02:** User approved the proposed V1 syntax-highlighting language set: C#, TypeScript, JavaScript, HTML, CSS, SQL, JSON, Bash, and PowerShell. Code snippets will use syntax highlighting, line numbers, and a copy-code button.
- **2026-12-02:** User selected support for both Mermaid diagrams authored directly in Markdown and externally created SVG/PNG diagrams embedded in lessons (Option C). Mermaid will be the default for editable, text-defined diagrams; image assets remain available when a more art-directed or complex visual is needed.

- **2026-12-02:** User selected a hybrid media-asset strategy (Option C): retain essential images, SVGs, and diagrams in the GitHub repository, and use external sources where appropriate. Exact selection criteria and asset-attribution practices will be finalised during implementation.

- **2026-12-02:** User confirmed the external-image policy (Option C): use suitable imagery only when it is legally permitted for the intended use, and provide attribution where the licence or source requires it. Prefer original diagrams and official/authoritative technical imagery when they best explain a topic; verify each asset's usage terms rather than assuming that publicly accessible images are reusable.
- **2026-12-02:** Preliminary online collision scan for possible Sanskrit-root fusions surfaced existing uses of **Arovia** (consumer/technology brands), **Vidyora** (school software and jewellery), **Unniva** (software company), **Arovidya** (health-technology site), and **Vidyaroha** (education technology company). Avoid these exact spellings in the next shortlist unless later legal/market checks show a clear reason they are usable. This is an initial web scan, not a trademark clearance search.

- **2026-12-02:** User selected and locked the brand name **Vidyunnati**, a coined fusion inspired by Sanskrit *Vidya* (knowledge/learning) + *Unnati* (elevation/progress). The intended meaning is advancement and personal elevation through shared knowledge.
- **2026-12-02:** User selected `vidyunnati.in` as the intended domain and plans to register/reserve it. Registration and availability are not yet confirmed; domain renewal pricing and trademark/company-name clearance remain to be checked.

- **2026-12-02:** User selected a wordmark-only identity for V1: use the `VIDYUNNATI` typographic wordmark without a separate symbol or icon for now.
- **2026-12-02:** User selected uppercase casing for the V1 wordmark: **`VIDYUNNATI`**.
- **2026-12-02:** User selected a blended wordmark treatment (Option C): combine bold and elegant typography with subtle custom letter treatments for the `VIDYUNNATI` wordmark.

- **2026-12-02:** User chose Option C for tagline placement: keep the `VIDYUNNATI` wordmark free of a tagline; use the brand line elsewhere on the website where it fits.

- **2026-12-02:** User selected **Start Learning** as the primary call-to-action wording on the public homepage (Option B). The CTA scrolls to the pricing and contact section.
- **2026-12-02:** User selected Option B for the public homepage **Start Learning** CTA: clicking it scrolls to the pricing and contact section. It does not open an email client or navigate directly to login.

- **2026-12-02:** User confirmed that the public homepage navigation should include a separate **Login** link in the top-right area. This remains distinct from the **Start Learning** CTA, which scrolls to pricing and contact information.
- **2026-12-02:** User approved the recommended public-homepage course-card content (Question 52): each card will show the course title, a short description, a relevant visual, the number of modules, and a subtle **Explore Course** link.
- **2026-12-02:** User clarified that the public **Explore Course** link is intentionally non-functional in V1; clicking it does nothing. Public course previews or navigation from this link are excluded for now.
- **2026-12-02:** User selected a curated public-homepage course presentation (Option C): use a visually curated layout with featured courses first, followed by category-based sections. The final featured-course selection and category ordering will be decided during content/design planning.
- **2026-12-02:** User expressed no preference for which courses are featured on the public homepage; choose featured courses without a fixed subject preference (random selection is acceptable).
- **2026-12-02:** User approved displaying **3 featured courses** at the top of the public homepage, in a premium, spacious layout. The featured courses may be selected without a fixed subject preference; the remaining courses will appear in their category-based sections.

- **2026-12-02:** User selected Option C for the public homepage hero: combine an aspirational message about knowledge-driven personal elevation and transformation with a clear statement that Vidyunnati is a premium global learning and knowledge-sharing platform.
- **2026-12-02:** User selected Option C for the public homepage hero headline tone: blend bold, aspirational language with intellectual, elegant phrasing. The actual headline and supporting copy will be drafted later from the approved brand message: knowledge-driven personal elevation, presented through a premium global knowledge-sharing platform.
- **2026-12-02:** User selected Option C for the public homepage hero visual treatment: combine dominant, high-quality typography with subtle atmospheric gradients, lighting effects, and restrained animation. Keep the overall presentation premium and uncluttered, using the dark theme and reddish-pink accents; avoid visual effects that compete with the headline or slow the experience.

- **2026-12-02:** User confirmed that the V1 public homepage should be one continuous, premium, carefully structured landing page, rather than separate pages for Home, Courses, Pricing, and Contact.
- **2026-12-02:** User approved the public-homepage section order (Question 61): Hero and brand introduction → Why Vidyunnati → three featured courses → complete category-based course catalogue → subscription pricing → contact/access request → footer. This is the agreed default flow for the V1 landing page.
- **2026-12-02:** User approved the three-pillar foundation for the public-homepage **Why Vidyunnati** section: **Knowledge Without Boundaries** (multiple disciplines, from technology and engineering to communication and health), **Learning With Clarity** (structured courses and thoughtfully organised lessons using diagrams, illustrations, and videos), and **Growth Through Knowledge** (turn shared knowledge into continuous personal and professional development). Final copy and visual treatment will be refined during design.
- **2026-12-02:** User selected Option C for the visual treatment of the three **Why Vidyunnati** pillars: present them as premium cards with distinctive abstract visuals, subtle gradients, and restrained hover interactions. The cards should feel sophisticated and cohesive with the dark, reddish-pink brand system; effects must remain subtle and not interfere with readability or responsive usability.

- **2026-12-02:** User approved the four public course-catalogue categories (Question 64): **Technology & Computing** (Angular, C#, PC Building, PC Components in Detail); **Automotive** (Yamaha R15 V3 2020 BS6 maintenance, TVS Jupiter 110 Drum Alloy OBD 2026 maintenance, Hyundai Creta SX(O) Diesel Automatic 2020 maintenance); **Communication & Leadership** (Toastmasters); and **Health & Fitness** (Gym Workouts). These categories will organise the full public catalogue after the three featured-course cards.
- **2026-12-02:** User selected Option C for public catalogue course-card design (Question 65): use a visual hierarchy with larger premium cards for the three featured courses and more compact course cards in the category-based catalogue, with refined hover interactions. Keep cards visually cohesive with the dark, reddish-pink Vidyunnati design system; hover effects should be restrained and accessible.

- **2026-12-02:** User confirmed that the USD 800/month subscription is charged per learner and includes complete access to the existing catalogue plus every new course added to Vidyunnati in the future (Question 66, Option B). There will be no separate course add-on fees or course-level tiers; payment enforcement remains outside the V1 static prototype.
- **2026-12-02:** User confirmed that the USD 800/month per-learner subscription automatically includes all future updates, revisions, and additional lessons added to existing courses, at no extra charge.

- **2026-12-02:** User confirmed V1 is strictly a prototype/demo (Option A): simulated login and local browser state are for demonstration only. Course content and client-side credentials may be inspected by visitors who access the deployed site's files; V1 does not provide genuine authentication, content protection, secure password handling, payment/subscription enforcement, or cross-device data synchronisation. These capabilities are deferred to a future backend/authentication implementation.

- **2026-12-02:** User selected Option A for the V1 login-page design: a **minimal-luxury** presentation with a dark background, centred login card, `VIDYUNNATI` wordmark, and subtle reddish-pink accent lighting. The layout should remain responsive and uncluttered; the split-screen and immersive full-screen alternatives are not part of the current direction.
- **2026-12-02:** User approved the proposed V1 login form: username and password fields, show/hide password control, **Remember Me** checkbox, and **Login** button. Registration and forgot-password functionality are excluded.
- **2026-12-02:** User explicitly removed the **Remember Me** feature from V1 (supersedes the earlier approval in Question 70). The login form will not include a Remember Me checkbox or related persistence option. Session persistence/logout behaviour will be kept simple and finalised during implementation; do not assume a Remember Me preference.
- **2026-12-02:** User specified the successful-login flow: show a branded splash screen, then open the Learning Dashboard. The splash should be a brief transition; its exact visual treatment and duration remain open for design.

- **2026-12-02:** User selected Option B for the post-login splash screen (Question 72): show the uppercase `VIDYUNNATI` wordmark, the brand line “Elevate lives through the power of shared knowledge,” and an elegant, restrained background animation before transitioning to the Learning Dashboard. Keep it brief; exact duration/motion remains an implementation detail.

- **2026-12-02:** User selected Option A for the authenticated-site navigation (Question 73): use a top navigation bar with the `VIDYUNNATI` wordmark on the left, Dashboard and Courses links, an admin-only Users link, and a profile menu on the right.
- **2026-12-02:** User selected Option A for the authenticated-site profile menu (Question 74): display the signed-in user's **name**, **role**, and a **Logout** action. Keep the menu minimal; account details and additional profile-management capabilities are excluded from V1.

- **2026-12-02:** User confirmed the post-logout destination (Q1): clicking **Logout** returns the user to the **public homepage**, not the login page.
- **2026-12-02:** User approved a personalised dashboard greeting (Q2): greet the signed-in learner by first name, e.g. “Welcome back, Kshitiz”.
- **2026-12-02:** User prioritised the fewest clicks and simplest navigation for the authenticated **Courses** link (Q3). The top-navigation **Courses** link should open the complete course catalogue directly, without an intermediate menu or extra selection step. From the catalogue, selecting a course opens its dedicated course overview page, as already specified.
- **2026-12-02:** User confirmed that the authenticated Courses catalogue should use the same category grouping and catalogue presentation as the public homepage (Q1). Keep the four categories and the established featured/compact course-card visual hierarchy. Course selection opens the course overview directly; do not add an intermediate page or menu. Public marketing sections (Why Vidyunnati, pricing, contact) remain specific to the public landing page.
- **2026-12-02:** User accepted the previously defined course overview page direction (Q2): show a course description, module list, learning progress, and a **Continue Learning** action, following the already confirmed resume behavior.
- **2026-12-02:** User accepted the proposed Learning Dashboard sections (Q3): a personalised first-name welcome, course cards, recently accessed courses, and learning-progress information. Keep the dashboard minimal and premium.

- **2026-12-02:** User selected Option C for course-card imagery (Question 75): use a hybrid visual approach. Use high-quality, legally usable real-world photography for practical courses such as car maintenance, bike maintenance, and PC building; use custom abstract illustrations for conceptual courses such as Angular, C#, and Toastmasters. Apply the same visual system consistently across public and authenticated catalogue cards, keeping imagery premium, cohesive with the dark/reddish-pink brand palette, and appropriately licensed. The exact treatment for PC Components in Detail and Gym Workouts can be settled during visual design if needed.
- **2026-12-02:** User selected Option C for the V1 course overview page (Question 76): use a premium hybrid layout with a cinematic course header/hero visual, concise course description, visible learner progress, and a beautifully structured module accordion below. Keep the overview polished and easy to scan; module and lesson navigation should remain direct and low-friction.

- **2026-12-02:** User selected Option A for the course-overview module accordion: **all modules are collapsed by default**. The user explicitly asked that the experience align as closely as practical with the supplied Microsoft Learn reference. Treat Microsoft Learn as the primary interaction and information-architecture reference for documentation pages: clear article hierarchy, predictable navigation, a table of contents, readable content sections, reference tables/code examples, and restrained UI. Preserve Vidyunnati's own dark theme, reddish-pink accents, typography, and premium visual identity; do not copy Microsoft's branding. This documentation-first alignment takes precedence over decorative treatments where they conflict, while retaining the previously approved course-overview components (course context, description, progress, module list, and Continue Learning action).

- **2026-12-02:** User approved replacing the previously proposed cinematic course-overview hero with a **compact, documentation-first course header**, closer to Microsoft Learn. The overview should prioritise a clear course title, concise description, and visible learning progress, followed by the structured module list and Continue Learning action. This supersedes the cinematic-header treatment in the earlier Question 76 decision; retain the approved premium dark Vidyunnati theme, but keep the presentation restrained and content-led.

- **2026-12-02 (updated by Q120 on 2026-12-03):** Expanded modules display lesson titles in an ordered list and completion checkmarks beside completed lessons. The earlier estimated-reading-time item is superseded: **do not display estimated reading times anywhere in V1**.
- **2026-12-02:** User approved Previous Lesson and Next Lesson controls at the bottom of each lesson (Question 80), in addition to the left course-navigation sidebar. This supports sequential learning while preserving direct sidebar navigation. The existing completion flow remains unchanged: after marking a lesson complete, show the completion confirmation with Next Lesson and Back to Course actions; do not auto-advance. First/last-lesson edge-state behaviour can be finalised during implementation.

- **2026-12-02:** User selected Option B for lesson-to-lesson navigation (Question 81): when a learner opens another lesson using Previous Lesson or Next Lesson, start the new lesson at the top rather than restoring a prior reading scroll position. This navigation choice does not alter the separately stored last-visited lesson used by Continue Learning.

## Latest decisions (Questions 82–86)

- **2026-12-02 — Q82, lesson completion:** Learners must explicitly click **Mark as Complete**. Lessons are not automatically marked complete when the reader reaches the bottom. Completion continues to drive the previously agreed progress indicators and completion confirmation flow.
- **2026-12-02 — Q83, assumed knowledge level:** Course content should progress from beginner fundamentals toward intermediate and advanced material. Do not assume prior knowledge at the start of a course; introduce concepts in a deliberate learning progression.
- **2026-12-02 — Q84, lesson length (updated by Q120 on 2026-12-03):** Lesson length is flexible and should be determined by the complexity and natural boundaries of the subject. Do not force an arbitrary reading-time limit or split topics unnaturally. **No estimated reading-time labels or calculations are required anywhere in V1.**
- **2026-12-02 — Q85, English style:** Use clear, neutral international English that is understandable to a global audience. Retain Indian examples, context, terminology, or units where they are relevant to the subject.
- **2026-12-02 — Q86, theme:** V1 will support **dark mode only** across the entire platform. No light-mode toggle or automatic device-theme switching is required in V1.

## Latest decisions (Questions 87–91)

- **2026-12-02 — Q87, lesson table of contents:** Generate the right-hand lesson table of contents automatically from the headings in each lesson. Highlight the currently active section as the learner scrolls. No per-lesson manual TOC configuration or override mechanism is required for V1.
- **2026-12-02 — Q88, left lesson navigation:** While a lesson is open, automatically expand its current module, highlight the active lesson, and keep all other modules collapsed. Learners can still expand another module manually to navigate elsewhere.
- **2026-12-02 — Q89, YouTube embeds:** Show a video thumbnail with a play button; load the actual embedded YouTube player only after the learner clicks. This reduces initial page loading and avoids loading every video player immediately.
- **2026-12-02 — Q90, lesson images:** Images remain static at their displayed size in V1. Clicking an image will not open a lightbox or enlarged viewer.
- **2026-12-02 — Q91, code-block line handling:** Code blocks will preserve line formatting and **not wrap long lines**. Long lines will be accessible through horizontal scrolling. Retain the previously approved syntax highlighting, line numbers, and Copy Code control.

## Latest decisions (Questions 92–96)

- **2026-12-02 — Q92, mobile navigation:** On mobile, use a compact `VIDYUNNATI` wordmark with a hamburger menu that opens a slide-out navigation drawer. Do not use a bottom navigation bar.
- **2026-12-02 — Q93, responsive breakpoints:** Mobile is below 768px; tablet is 768px–1199px; desktop is 1200px and above. Adapt primarily to viewport width rather than height.
- **2026-12-02 — Q94, breadcrumbs:** Display breadcrumbs consistently on course and lesson pages to show the user's location in the hierarchy. Example: `Dashboard > Courses > Angular > Components > Lifecycle Hooks`.
- **2026-12-02 — Q95, wide tables and diagrams:** Keep their original dimensions and allow horizontal scrolling within the content area on narrow viewports; do not scale technical content down merely to fit.
- **2026-12-02 — Q96, accessibility prioritisation:** Prioritise the visual design for V1 and defer dedicated accessibility refinements to a later pass. Retain sensible semantic HTML and native control behaviour where practical; do not interpret this as intentionally removing basic usability.

## Latest decisions (Questions 97–101)

- **2026-12-02 — Q97, Learning Dashboard course presentation:** Display all nine courses on the Learning Dashboard, grouped into the four established categories. Keep Recently Accessed as a separate dashboard section rather than replacing the full catalogue with a reduced selection.
- **2026-12-02 — Q98, login persistence:** Use tab-session persistence. A signed-in user remains signed in through page refreshes within the same browser tab, but the simulated session ends when that tab is closed. This is a prototype convenience only, not secure authentication.
- **2026-12-02 — Q99, public homepage navigation:** Use a transparent navigation bar at the top of the homepage that transitions into a solid dark sticky bar as the visitor scrolls. Keep the transition restrained and consistent with the dark premium design.
- **2026-12-02 — Q100, Recently Accessed:** Show the three most recently accessed courses on the Learning Dashboard. Store this learning-navigation state locally per account as previously agreed.
- **2026-12-02 — Q101, admin Users page:** Use a simple, premium-styled, read-only table containing the six agreed columns: First name, Last name, Email, Date joined, Username, and Role. No search, filters, expandable rows, account management, password display, or user-activity tracking in V1.

## Latest decisions (Questions 102–106)

- **2026-12-02 — Q102, public homepage navigation:** Use the full navigation: `VIDYUNNATI` wordmark, **Why Vidyunnati**, **Courses**, **Pricing**, **Contact**, and **Login**. Section links should smoothly scroll to their corresponding sections on the continuous landing page; Login navigates to the login screen.
- **2026-12-02 — Q103, pricing presentation:** Show one prominent premium pricing card stating **USD $800 per learner per month**, with the agreed subscription inclusions and a **Start Learning** CTA. Do not show multiple plans, tiers, or comparison tables.
- **2026-12-02 — Q104, contact interaction:** Display the public contact email `adminatlandd2023@gmail.com` with a **Copy email** button. Do not launch the visitor's default email application or prefill a message in V1.
- **2026-12-02 — Q105, footer:** Use an expanded footer containing the wordmark/brand identity, useful navigation links, course categories, contact information, and copyright. Keep its visual density controlled and consistent with the premium dark theme.
- **2026-12-02 — Q106, accent palette:** Use a sophisticated reddish-pink blend: deep crimson for emphasis, brighter pink for interactive elements, and subtle rose gradients for atmospheric accents. Maintain strong contrast against the dark background and avoid using gradients everywhere.

## Discovery progress and remaining scope (historical note)

- This section reflected the state after Question 106 and has been superseded by the final discovery decisions in Questions 107–121.
- Requirements discovery is now complete. Do not continue asking additional scope questions unless a genuine implementation blocker or contradiction is discovered.

## Latest decisions (Questions 107–111)

- **2026-12-02 — Q107, Angular architecture:** Build V1 using modern Angular standalone components, a feature-based project structure, and lazy-loaded routes. Do not use the older NgModules-first architecture.
- **2026-12-02 — Q108, routing:** Use hash-based client-side routing for reliable GitHub Pages hosting without requiring server-side URL rewrite rules. Example route shape: `vidyunnati.in/#/courses/angular/...`.
- **2026-12-02 — Q109, course metadata:** Store course, module, lesson ordering, names, and descriptions in separate JSON configuration files rather than embedding this metadata in TypeScript or each Markdown lesson.
- **2026-12-02 — Q110, lesson authoring format:** Use standard Markdown with a predefined set of supported extensions/components for callouts, YouTube video embeds, and Mermaid diagrams. Do not support arbitrary embedded HTML or custom Angular components inside lesson Markdown in V1.
- **2026-12-02 — Q111, asset organisation:** Use a hybrid asset structure: course-specific folders for lesson images/diagrams and a shared central location for reusable assets. Keep all required local assets in the GitHub repository; use external assets only when appropriate and legally usable.

## Latest decisions (Questions 112–116)

- **2026-12-02 — Q112, lesson loading:** Load lesson Markdown files on demand from static files in the repository. Course/module/lesson structure and ordering remain in JSON metadata files. Do not bundle every lesson's text into the initial Angular application payload.
- **2026-12-02 — Q113, Markdown standard:** Support GitHub Flavoured Markdown (GFM), including tables, fenced code blocks, task lists, and standard GFM features.
- **2026-12-02 — Q114, callout authoring:** Use the agreed Markdown blockquote alert convention, for example `> [!TIP]`, `> [!WARNING]`, and `> [!IMPORTANT]`. Render these as consistent Vidyunnati callout components. Do not require custom HTML-like tags in authored lessons.
- **2026-12-02 — Q115, external links:** External links inside lessons open in a new browser tab and display a subtle external-link indicator. Add appropriate safe link attributes when implementing this behaviour.
- **2026-12-02 — Q116, lesson image sizing:** Preserve image aspect ratios and constrain normal images to the lesson reading column. Wide diagrams/technical visuals may use a horizontally scrollable container rather than being shrunk or distorted to fit.

## Latest decisions (Questions 117–121)

- **2026-12-03 — Q117, Markdown rendering integration:** Use `ngx-markdown` as the Angular Markdown integration for V1, configured to load individual lesson files on demand and support the approved GitHub Flavoured Markdown and custom lesson conventions. Verify version compatibility with the selected Angular release during implementation.
- **2026-12-03 — Q118, syntax highlighting:** Use Prism.js integrated with the Markdown rendering pipeline. Configure the approved language set: C#, TypeScript, JavaScript, HTML, CSS, SQL, JSON, Bash, and PowerShell. Code blocks must retain line numbers, copy-code controls, and horizontal scrolling without line wrapping. Confirm the exact integration approach and compatibility during implementation.
- **2026-12-03 — Q119, Mermaid rendering:** Render Mermaid diagrams inline when the relevant lesson is loaded. Do not load/render diagrams for lessons that are not open. Apply a dark visual theme consistent with Vidyunnati.
- **2026-12-03 — Q120, estimated reading time:** Do not calculate or display estimated reading times anywhere in V1. This explicitly supersedes the earlier Q79 preference to show per-lesson reading-time labels. Lesson length remains flexible and based on topic complexity; no time estimate is needed in navigation or metadata.
- **2026-12-03 — Q121, GitHub Pages deployment:** Configure GitHub Actions to build and deploy the site automatically whenever changes are pushed to the `main` branch, and also expose a manual workflow-dispatch trigger.

## Discovery status

- Requirements discovery is **complete through Question 121**. The brand, public landing page, course catalogue, login/dashboard, roles, lesson experience, content format, responsive layouts, static-prototype constraints, Angular architecture, rendering libraries, and deployment workflow have been specified.
- Proceed to **Step 2: implementation**. Before coding, consolidate this document into a concise implementation checklist and translate the confirmed choices into an Angular project structure. Treat unresolved technical details (such as exact compatible package versions, security-safe Markdown rendering, and the GitHub Pages base path) as implementation checks rather than more discovery questions.


## Step 2 implementation baseline (2026-12-03)

- **Angular application:** A standalone-component Angular application with feature-based folders, lazy-loaded authenticated routes, and hash-based routing. The starter project is pinned to Angular `22.3.0` / CLI and build `22.3.0`, with Node.js `22.22.3` as the project runtime baseline.
- **Lesson rendering:** `ngx-markdown` `22.1.1` with Marked `18.x`; GitHub Flavoured Markdown is enabled. Angular HTML sanitisation remains enabled, and raw HTML supplied inside lesson Markdown is escaped rather than rendered. External HTTP(S) links open in a new tab with `noopener noreferrer`.
- **Code and diagrams:** Prism.js `1.30.x` with the approved languages, line-number plugin, and Clipboard.js copy control; Mermaid `11.x` renders diagrams on lesson pages using the Vidyunnati dark theme. YouTube lesson embeds use a thumbnail first and create the iframe only after a learner clicks Play.
- **Lesson conventions:** Blockquote alerts use `> [!TIP]`, `> [!WARNING]`, and `> [!IMPORTANT]`. YouTube embeds use a fenced `youtube` block with an 11-character video ID. Do not add arbitrary HTML or Angular components to lesson Markdown.
- **Content seed:** The initial project includes JSON metadata for all nine courses, two modules per course, and 18 Markdown starter lessons (two per course). These lessons are first-pass material for user review, not a fully signed-off final curriculum. Vehicle content deliberately refers to the exact owner's manual/service documentation for model-specific numeric specifications.
- **Visual assets:** The project includes nine original generated course-card visuals. Conceptual courses use abstract editorial artwork; practical topics use photorealistic illustrative imagery. These visuals are not official product photography and are not exact model/variant reference images. Replace them with confirmed, licensed/official photography if exact vehicle or component fidelity is required.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds and deploys on pushes to `main` and supports manual `workflow_dispatch`. It chooses a repository subpath base URL by default and switches to `/` when `public/CNAME` is added for the later custom-domain setup.
- **Prototype state:** The three demo accounts are hardcoded in the client; login state uses `sessionStorage`; course progress and recently accessed courses use account-keyed `localStorage`. No backend, database, secure access control, payment processing, subscription enforcement, cross-device sync, or activity logging has been added.
- **Build verification note:** The project source and content metadata were created and statically checked for TypeScript syntax, JSON validity, and asset-path completeness. A full Angular dependency install/build was not run in this environment: its installed Node.js runtime is `22.16.0`, below Angular 22's required Node `22.22.3` line, and npm registry requests from the container did not complete. Run `nvm use` (or install Node `22.22.3`), then `npm install` and `npm run build` before publishing.

## Firebase Google sign-in integration (Dec 2026)

- Added Firebase JavaScript SDK 13.5.1 and isolated provider logic in `src/app/core/firebase/`.
- `AuthService` remains the application-facing auth facade; course and dashboard components do not import Firebase.
- Google sign-in uses Firebase Authentication popup flow, because the app is hosted on GitHub Pages rather than Firebase Hosting.
- Auth persistence now uses `browserLocalPersistence` with a seven-day application expiry so push notifications can open Messages in a new tab. This supersedes the earlier tab-session preference. Explicit logout still ends the session.
- Firebase UID is used as the learner progress key.
- All new Google accounts default to Learner. Admin and Advisor roles come only from Firebase Auth custom claims.
- Added a trusted local Firebase Admin SDK utility in `tools/firebase-admin/` to assign roles; service-account JSON is explicitly gitignored.
- Removed hardcoded demo credentials from the application bundle.
- The Vidyunnati Firebase web configuration is present. Live Google sign-in still needs verification.
- `FIREBASE_GOOGLE_SIGNIN_SETUP.md` contains setup and deployment steps.
- This change integrates authentication only; it does not secure static course assets on GitHub Pages or add Firestore, messaging, advisor assignment or push notifications.
- The application lockfile includes Firebase 13.5.1.

## Current membership presentation (25 December 2026)

- The earlier USD $800 per learner per month decisions above are historical and are superseded for the current public site.
- The public landing page presents membership benefits without a price. Its membership card uses a **Contact Us** button that scrolls to the contact section of the same page.
