# VIDYUNNATI

A premium, documentation-first learning platform prototype built with Angular and designed for GitHub Pages.

> Elevate lives through the power of shared knowledge.

## V1 scope

- Public one-page landing site with course catalogue, pricing, and contact information.
- Three seeded demo accounts, simulated role-aware navigation, and a read-only admin Users page.
- Learning dashboard, nine course paths, module/lesson navigation, and local lesson progress.
- Markdown lessons loaded on demand from `src/assets/content`.
- GitHub Flavoured Markdown, Prism syntax highlighting, line numbers, copy-code buttons, Mermaid diagrams, and standardised callouts.
- Hash-based routing for GitHub Pages.
- Automatic deployment on pushes to `main`, with a manual workflow trigger.

## Important prototype limitation

This is a **static prototype**, not a secure subscription platform. Demo credentials, user records, course content, and role checks are shipped to the browser and can be inspected or bypassed. Progress and recent-course state are stored in the current browser only. There is no real authentication, database, server-side authorisation, payment processing, or subscription enforcement. Do not use real passwords or confidential content in this V1.

## Requirements

- Node.js `22.22.3` (see `.nvmrc`; Angular 22 also supports the documented Node 24 line).
- npm 10 or later.

## Run locally

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI, normally `http://localhost:4200`. Commit the generated `package-lock.json` to the repository so GitHub Actions can use `npm ci` for reproducible installs.

## Demo accounts

| Role | Username | Password |
|---|---|---|
| Learner | `kshitiz` | `kshitiz` |
| Learner | `ksaroj` | `ksaroj` |
| Admin | `sahuf` | `sahuf` |

The account list is intentionally hardcoded for this prototype. The session survives page refreshes in the same tab and ends when the tab is closed. Course progress and recently accessed courses are stored in `localStorage`, keyed by username.

## Course content authoring

- Course/module/lesson titles, ordering, and Markdown paths are in `src/assets/data/courses.json`.
- Individual Markdown files are under `src/assets/content/<course>/<module>/<lesson>.md`.
- Course-specific card visuals and images belong in `src/assets/courses/<course-id>/`.
- Shared reusable assets belong in `src/assets/shared/`.

### Supported Markdown conventions

- GitHub Flavoured Markdown: headings, links, lists, tables, task lists, and fenced code blocks.
- Code fence languages: C#, TypeScript, JavaScript, HTML, CSS, SQL, JSON, Bash, PowerShell.
- Callouts:

  ```markdown
  > [!TIP]
  > A useful tip.

  > [!WARNING]
  > A safety warning.

  > [!IMPORTANT]
  > A key point.
  ```

- Mermaid: use a fenced code block with `mermaid` as the language.
- YouTube: use a fenced block with `youtube` and an 11-character YouTube video ID on the next line. The thumbnail is shown first; the iframe is created only when the reader presses Play.

Do not add arbitrary HTML or Angular component tags to lesson Markdown. Angular's Markdown sanitisation remains enabled.

## GitHub Pages deployment

1. Create a GitHub repository and push this project to its `main` branch.
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys after every push to `main`; it can also be started manually from the Actions tab.
4. Before adding a custom domain, the workflow automatically uses the repository subpath as Angular's base URL.
5. After the site is reviewed and the custom domain is ready, add `public/CNAME` containing `vidyunnati.in` (one line), configure the custom domain under GitHub Pages, and complete the DNS records at your registrar. The workflow will then build with `/` as the base URL.

The chosen domain is a project decision, not confirmation that it has been registered or that DNS is configured.

## Build

```bash
npm run build
```

The deployable static site is written to `dist/vidyunnati/browser`.

## Notes for review

- The initial course material is starter content for review, not a fully validated final curriculum.
- Vehicle maintenance notes deliberately defer exact model-specific capacities, pressures, intervals, and procedures to the correct owner manuals or official service information.
- Generated course-card visuals are illustrative, not exact representations of every year/variant.
- No estimated reading times, global search, bookmarks, quizzes, interactive exercises, light mode, self-registration, user management, activity logging, or payment features are included in V1.
