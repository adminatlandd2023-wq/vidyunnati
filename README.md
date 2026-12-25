# VIDYUNNATI

A premium, documentation-first learning platform built with Angular and hosted on GitHub Pages.

> Elevate lives through the power of shared knowledge.

## Current V1 scope

- Public landing page, course catalogue, membership information and contact details.
- Firebase Authentication with Google Account sign-in.
- Role-aware navigation using trusted Firebase custom claims (`Learner`, `Advisor`, `Admin`).
- Learning dashboard and nine course paths with module/lesson navigation.
- Markdown lessons loaded on demand from `src/assets/content`.
- GitHub Flavoured Markdown, Prism syntax highlighting, Mermaid diagrams and standardised callouts.
- Legal pages: Terms of Use, Acceptable Use, Disclaimer and Privacy Policy.
- Course advisor conversations, admin advisor assignments and optional browser push notifications.
- GitHub Pages deployment on pushes to `main`, plus a manual workflow trigger.

## Important production boundaries

Google sign-in now uses Firebase Authentication. New Google accounts receive the least-privileged `Learner` role by default. Admin and Advisor roles must be assigned using the trusted Admin SDK utility in `tools/firebase-admin`; never grant these roles from browser code or based on an email address.

This release does **not** yet include a server-side user profile directory, Firestore-backed progress or payment processing. Membership access requests are stored in Firestore; an Admin approves them after payment is confirmed outside the website. Approved Google accounts can use the learning space and included advisor support. Advisor conversations are stored in Firestore and delivered through isolated messaging functions. Browser push requires each recipient to opt in on their device. Server-side membership enforcement for every callable API and protected lesson delivery remain deferred. Course lessons are shipped as static assets through GitHub Pages and can be retrieved by URL; do not treat the current client-side access gate as a secure paid-content boundary.

The learner's course progress and recently accessed courses are stored in browser `localStorage`. Firebase Auth keeps sign-in across browser tabs and restarts for up to seven days on that device. Explicit logout ends the session sooner.

## Requirements

- Node.js `22.22.3` (see `.nvmrc`; use the project's pinned version for reproducible local builds).
- npm 10 or later.

## Run locally

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI, normally `http://localhost:4200`. To test Google sign-in locally, use a staging Firebase project where possible and authorise `localhost` in that project's Authentication settings.

## Firebase Google Account sign-in

The Firebase Web App configuration for project `vidyunnati` is populated in `src/app/core/firebase/firebase.config.ts`. The Firebase browser config contains public project identifiers, not service-account credentials. Never put a service-account JSON file, Admin SDK private key or other server credential in `src/`, `public/` or a browser bundle.

Before login can work, enable the Google provider in Firebase Authentication and add `vidyunnati.in` (and `www.vidyunnati.in` if it serves the login page) to Authentication's Authorized domains. See [FIREBASE_GOOGLE_SIGNIN_SETUP.md](./FIREBASE_GOOGLE_SIGNIN_SETUP.md) for the complete setup, role assignment and production checklist.

Google sign-in is admission-controlled: the Google account email must have an approved membership request, unless the account has a trusted Admin or Advisor custom claim. The browser shows a request-access form, while approval remains an Admin action after payment confirmation.

The public request-access callable has a Firestore-backed limit of three requests per email and ten requests per source IP per hour. Firebase App Check with reCAPTCHA v3 is the built-in additional control to enable when a production web site key is available; it is not enforced yet so local and existing deployments do not break.

## Trusted role assignment

Sign in once with the intended administrator account, then use the Firebase Admin SDK script under `tools/firebase-admin` to assign the `Admin` custom claim. Keep the service-account JSON outside the repository and set `GOOGLE_APPLICATION_CREDENTIALS` to its secure path. See the setup guide for exact steps.

## Course content authoring

- Course/module/lesson titles, ordering and Markdown paths are in `src/assets/data/courses.json`.
- Individual Markdown files are under `src/assets/content/<course>/<module>/<lesson>.md`.
- Course-specific card visuals and images belong in `src/assets/courses/<course-id>/`.
- Shared reusable assets belong in `src/assets/shared/`.

### Supported Markdown conventions

- GitHub Flavoured Markdown: headings, links, lists, tables, task lists and fenced code blocks.
- Code fence languages: C#, TypeScript, JavaScript, HTML, CSS, SQL, JSON, Bash and PowerShell.
- Callouts: `> [!TIP]`, `> [!WARNING]` and `> [!IMPORTANT]`.
- Mermaid: use a fenced code block with `mermaid` as the language.
- YouTube: use a fenced block with `youtube` and an 11-character YouTube video ID on the next line. The thumbnail is shown first; the iframe is created only when the reader presses Play.

Do not add arbitrary HTML or Angular component tags to lesson Markdown. Angular's Markdown sanitisation remains enabled.

## GitHub Pages deployment

1. In repository Settings → Pages, set **Build and deployment → Source** to **GitHub Actions**.
2. Keep `public/CNAME` containing `vidyunnati.in`.
3. The workflow detects the CNAME and builds Angular with base href `/`.
4. Before pushing a dependency change, run `npm install` locally and commit both `package.json` and the regenerated `package-lock.json`. The workflow uses `npm ci` when a lockfile exists, so the lockfile must match `package.json`.

## Build

```bash
npm run build
```

The deployable static site is written to `dist/vidyunnati/browser`.
