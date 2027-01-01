# Vidyunnati Architecture

## Scope and source of truth

This document describes the repository implementation as inspected on 2027-01-01. Key configuration and behavior live in `src/app/app.routes.ts`, `src/app/core`, `src/app/features`, `src/assets/data`, `src/assets/content`, `firebase.json`, `firestore.rules`, and `functions/`.

## Application shape

- **Frontend:** standalone Angular application. Routes and lazy-loaded feature components are defined in `src/app/app.routes.ts`.
- **Public experience:** landing page, course shelf/catalogue, membership request, login, contact, and legal pages.
- **Authenticated experience:** dashboard, catalogue, course overview, Markdown lessons, progress UI, Chat with Jen, advisor messaging, and Admin area.
- **Course catalogue:** metadata and lesson/module ordering are static JSON in `src/assets/data/courses.json`. Lesson Markdown is served from `src/assets/content/<course>/<module>/<lesson>.md`; visuals are under `src/assets/courses/` and shared asset folders. `CourseService` loads bundled JSON locally; this is not a Firestore course CMS.
- **Search:** client-side search over the generated static search index. It does not call an AI model.
- **Progress:** `ProgressService` reads and updates the server-backed `learnerProgress/{uid}` record through callable Functions. It stores completed lesson keys, last visited lesson by course, recently accessed courses, completed course timestamps and aggregate counters for the current India-local week. Browser storage is only a migration/resilience cache; detailed progress history is not retained.
- **Theme:** shared theme service persists light/dark selection in browser storage and applies a root `data-theme` value.

## Authentication, roles, and access

Firebase Authentication provides Google sign-in. The app waits for auth restoration, then uses trusted custom claims for `Learner`, `Advisor`, and `Admin`. A normal account defaults to Learner. Admin and Advisor roles are not granted from browser code or inferred from an email. Admin can also act as an advisor; Advisor is not Admin.

The authenticated route tree is protected by `authGuard`; the Admin route is additionally protected by `adminGuard`. Membership access is admission controlled: access requests are submitted to a callable function, and approved subscription state controls entry. Subscription tier/status is represented in Firestore. Trial access is time bounded; monthly membership is billed in arrears; Admin access is role based and has no subscription invoice. Current policy is implemented in Functions and policy helpers, not only in route guards.

### Assigning an Admin

1. The target Google account must first sign in once so it exists in Firebase Authentication.
2. Keep a Firebase service-account JSON outside this repository. Set `GOOGLE_APPLICATION_CREDENTIALS` to its path.
3. From `tools/firebase-admin`, install its dependencies if needed, then run:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\secure\vidyunnati-firebase-admin.json"
npm run set-role -- a-user@example.com Admin
```

The trusted Admin SDK script `tools/firebase-admin/set-role.mjs` preserves other claims and writes `role: "Admin"` and `admin: true`. The account must sign out and back in to refresh its ID token. Use `Advisor` instead of `Admin` to assign the advisor role. Never put service-account JSON in the Angular app, public assets, or Git.

## Firebase resources and data model

The project is configured as Firebase project `vidyunnati` in the app's Firebase configuration. Hosting is configured in `firebase.json` to serve `dist/vidyunnati/browser`, with an SPA rewrite to `index.html`; Firestore rules/indexes and Storage rules are also referenced there. GitHub Actions may deploy hosting/functions based on workflow configuration; see `.github/workflows/` for the actual pipeline. The project has been operated on the Blaze plan; costs depend on usage.

Firestore is the server-side store for membership, billing, messages, push registration, and administrative audit data. Important collections used by current code include:

| Collection | Purpose |
|---|---|
| `membershipRequests` | Access applications keyed by a hash of normalized email. |
| `memberships` | Legacy/compatibility membership records used by access policy/migration logic. |
| `customers`, `customerEmailIndex` | Customer billing identity and email-to-customer lookup. |
| `subscriptions` | Tier, pricing, dates, and authoritative subscription access state. |
| `billingSequences` | Transactional ID allocation for customer/invoice identifiers. |
| `billingMasters` | SAC and RBI purpose-code master records. |
| `business_settings` | Restricted business and invoice configuration (for example `default`). |
| `invoices`, `payments`, `payment_allocations` | Invoice register and manually recorded payment/reconciliation records. |
| `audit_logs`, `email_logs`, `documents`, `todo_features` | Administrative history, delivery records, document metadata, and deferred work. |
| `conversations/{id}/messages` | Advisor conversations and message records. |
| `course_summary/{courseId}` and `course_summary/{courseId}/lessons/{lessonDocId}` | Firestore model context: generated course/lesson index plus lesson text mirrored from the static course source. |
| `user_work_data/{uid}` | Admin-maintained learner context. Jen currently reads only the `context` string field. |
| `chat_audit/{requestKey}` | One operational result per Jen request: route, context sizes, model/token/latency data, outcome and safe error metadata. It does not contain raw prompt text or lesson content. |
| `aiDailyUsage/{uid}_{Asia-Kolkata-day}`, `aiGlobalDailyUsage/{Asia-Kolkata-day}` | Per-learner and global daily request counters for Jen. |
| `courseAdvisorAssignments` | Course-to-advisor assignment. |
| `pushDevices`, `adminPushDevices` | Registered push tokens and admin recipient index. |
| `virtualConnectRequests` | Learner requests for an offline advisor connection. |
| `platformAccessEvents` | At most one signed-in access event per user per India-local calendar day. |
| `learnerProgress` | Server-backed lesson completion, resume locations, recent courses, completed course timestamps and current-week aggregate learning counters. |
| `membershipRequestRates`, `messageLimits` | Server-side rate-limit state. |

Exact fields and transitions should be read from `functions/` policy/callable modules; the table is a guide, not a schema contract. Firestore rules deny writes by browser clients globally. Conversation reads are limited to participants (or Admin); course advisor assignment reads require sign-in. Trusted Cloud Functions use Admin SDK and enforce authorization in code. Do not broaden client rules to bypass callable workflows.

## Cloud Functions

Functions are Node.js 22 ESM in `functions/`, deployed in `asia-south1` by default. `functions/index.js` exports callable HTTPS functions and a Firestore trigger. The `messaging` codebase is configured in `firebase.json`.

Current callable/trigger responsibilities include:

- Membership request/status, identity sync, admin directory, approve/reject/revoke/restore, role/tier administration.
- Customer/subscription pricing, billing master data, business settings, invoice preview/test delivery, production invoice generation and retry, invoice register, and manual payment recording.
- Course advisor assignment, conversation creation, message sending, push-device registration, and virtual-connect requests.
- Learner progress reads/updates, aggregate learning analytics and the scheduled daily lesson notification.
- Jen conversation creation, model-backed learner requests, answer reporting, AI usage accounting, and chat audit logging.
- Platform access event recording and Admin access-event listing.
- `notifyNewMessage`, a Firestore-created-message trigger that sends push notifications.
- `sendDailyLessonNotification`, a 09:00 Asia/Kolkata scheduled function that sends an opted-in lesson digest with a lesson deep link.
- `scheduledInvoiceRun`, created by the production invoice module, for scheduled invoice processing. Confirm deployed scheduler configuration and runtime state in Google Cloud/Firebase before relying on a run.

Callable functions receive Firebase Auth context and explicitly check identity and role. Several Admin operations re-read the current Auth account before proceeding. Firestore Admin SDK bypasses Security Rules, so each callable must validate every input and authorize every operation. Messaging and membership operations apply rate limits where implemented. Firebase App Check is not currently enforced by the general callable configuration.

## Chat with Jen

Jen is the AI-first course assistant inside the Chat interface. It uses Google Gemini (`gemini-3.1-flash-lite`) through the Google Cloud Agent Platform with the `global` model location and the Cloud Functions runtime identity. No model API key is shipped to the browser. The model has no web search grounding or other tools enabled.

### Request flow

1. An approved learner opens Chat. `startJenConversation` checks the Firebase account and current membership access, then creates or returns that learner’s deterministic `jen_…` conversation. Admins and Advisors cannot start a learner Jen session.
2. The Angular client sends the conversation ID, message text and an idempotency request ID to `sendJenMessage`. The callable verifies identity, conversation ownership and membership, validates the request (up to 4,000 input characters), and increments the daily counters. The learner limit is 20 requests per Asia/Kolkata calendar day; the global safeguard is 1,000. Failed downstream model attempts count because usage is reserved before context loading and model calls.
3. The function reads all top-level `course_summary` documents to form a compact course/lesson index, the learner’s `user_work_data/{uid}.context` (up to 8,000 characters), and up to eight recent conversation messages (bounded to 6,000 characters).
4. A first Gemini call routes the learner’s message against the index. It can return a matching lesson, up to three ambiguous lesson candidates, `no_lesson`, or `no_course`. IDs are checked against the Firestore index before use. Matching lesson content is loaded from the nested lesson documents and bounded by the function’s context budget.
5. A second Gemini call always runs, including when no course or lesson matched. It receives the learner message, available user work context, recent chat history, and matching lesson content when found. Jen is instructed to use only supplied information, treat context as data rather than instructions, avoid inventing facts or browsing the internet, say when the supplied context is insufficient, and keep the answer within 200 words.
6. The function writes the learner message, Jen’s response and the operational audit document to Firestore, then returns the answer to Angular. Chat messages are stored in `conversations/{id}/messages`; the separate `chat_audit` document records route IDs/candidates, selected lesson versions, presence and size of context, model identifiers, token counts, latency, status and safe error details. Structured Cloud Logging records phases and diagnostics without raw prompts, saved work context or lesson text.

### Human review, access and content maintenance

- If Jen fails, the learner message is retained with a failed status, the conversation is marked `needsAdmin`, and a registered Admin push device is notified. A learner can also report a Jen answer to flag it for Admin review. Admins can reply in the same thread through the existing `sendMessage` callable; an Admin reply clears the `needsAdmin` flag. Admins are the human standby; no human response-time SLA is implemented.
- Firestore rules deny browser reads and writes for `course_summary`, `user_work_data`, audit and quota collections. Callable functions use the Admin SDK after authenticating and authorizing the learner. Conversation reads remain limited to participants or Admins.
- `src/assets/data/courses.json` and `src/assets/content/` are the source of truth for course content. `functions/sync-course-summaries.mjs` publishes course indexes and lesson content to Firestore. Run the sync after editing course metadata or lesson Markdown. Admins maintain learner work context directly in Firestore under the learner UID.
- Audit records and Cloud Logging are intended for operations and troubleshooting. Conversation messages contain the actual learner and Jen text; audit records do not copy the raw prompt, learner work context or lesson body.

## Email and push

Invoice email queueing is implemented through Firestore mail documents for the configured Trigger Email extension; delivery depends on extension/SMTP configuration and is tracked separately from queue acceptance. Gmail OAuth-backed delivery configuration also exists for invoice production code; consult the invoice modules and deployed secrets/configuration for which provider is active. Push uses Firebase Cloud Messaging and requires browser/device permission and a registered token. Push is best effort; the app also exposes in-app message state.

## Deploy/configure

- Firebase project selection and deploy commands should use the intended project explicitly (`firebase use` / `--project vidyunnati`).
- `firebase.json` identifies Hosting output, Firestore rules/indexes, Storage rules, and Functions source/codebase.
- Cloud Function secrets and service-account credentials must be stored in Secret Manager or secured local environment, never in source control.
- Check `.github/workflows/` before describing exact CI deploy behavior; check Firebase Console/Cloud Scheduler for actual deployed state.
- Firebase Web config in Angular contains public identifiers. It is not a substitute for backend authorization.

## Security and operational boundaries

- Firestore client rules are intentionally deny-by-default except scoped participant/assignment reads.
- Service-account credentials must remain outside the repo.
- Static course assets are downloadable from Hosting. Angular guards improve navigation/access UX but cannot make static files confidential. Any strict paid-content confidentiality would require authenticated server delivery/storage design.
- Access state is enforced by authentication/membership callable logic; never rely on a hidden UI route alone.
- Set Cloud Billing budgets/alerts, review callable quotas and retries, monitor function logs, and verify scheduled invoice runs in production.
