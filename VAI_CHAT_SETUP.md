# VAI Chat setup

## Gemini configuration

The `sendJenMessage` callable calls Gemini through the Gemini Enterprise Agent Platform using the Cloud Functions runtime service account. Model location is `global`. Both routing and answer calls currently use `gemini-3.1-flash-lite`. The model does not have internet grounding or tools enabled.

Before deploying the callable, grant its runtime service account the Agent Platform inference permission in the `vidyunnati` project. Do not add an API key to Angular or check a service account key into the repository.

## Course summary source and sync

Course metadata in `src/assets/data/courses.json` and lesson Markdown under `src/assets/content` are the source of truth. `functions/sync-course-summaries.mjs` publishes them to Firestore:

- `course_summary/{courseId}` holds the course title, description, version, and compact lesson index.
- `course_summary/{courseId}/lessons/{moduleId}__{lessonId}` holds lesson content and its content hash.

Run the sync from Cloud Shell after changing course data or lesson content. Upload a ZIP containing the `functions` directory, `src/assets/data/courses.json`, and `src/assets/content` directory, then run:

```bash
gcloud config set project vidyunnati
gcloud auth application-default login
unzip vai-course-summary-sync.zip -d ~/vai-course-summary-sync
cd ~/vai-course-summary-sync/functions
npm ci
npm run sync-course-summaries
```

Cloud Shell's authenticated Google account needs permission to write Firestore. This uses user credentials through Application Default Credentials; no service-account key file is needed. The sync also removes stale lesson documents after course content is deleted or renamed.

## Learner work context

Admins maintain `user_work_data/{uid}` in Firestore. V1 reads only the `context` string field, with a maximum of 8,000 characters. The document ID must be the learner's Firebase Auth UID. Other fields are ignored by the model call.

Example document:

```json
{
  "context": "The learner prepares a weekly operations report for regional managers. Updates should state the issue, impact, and next action owner.",
  "updatedBy": "admin-uid",
  "updatedAt": "Firestore timestamp"
}
```

Firestore client rules deny direct reads and writes to `course_summary`, `user_work_data`, `chat_audit`, and quota collections. The callable uses the Admin SDK and checks the authenticated learner before reading work context.

## Usage and diagnostics

The current per-learner cap is 20 requests per Asia/Kolkata calendar day. A global safeguard is set to 1,000 requests per Asia/Kolkata day. Both are constants in `functions/jen-chat.js` and should be revisited before public launch. The learner counter increments before retrieval and model calls, so downstream failures count.

Each request emits structured Cloud Logging events for acceptance, context load, routing, lesson load, response save, and failure. `chat_audit` stores request identity, route IDs and versions, context sizes, model IDs, token usage, latency, outcome, and safe error category. Raw prompts, user work context, and lesson text are excluded from audit records and Cloud Logging.

When Jen fails to answer, the conversation is marked `needsAdmin`, the saved learner message remains in the thread, and registered admin push devices receive a review notification. Learners can also report an answer; the audit record and conversation are flagged for admin review.

## Deployment dependencies

The API must be enabled, the Functions runtime identity must have model inference permission, and the Firebase project must permit Cloud Functions to reach the global Agent Platform endpoint. Deploy Firestore rules and the `messaging` functions codebase after review. The course summary sync is a separate command and does not run during function deployment.
