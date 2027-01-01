# Vidyunnati Product

Updated: 1 January 2027

## What Vidyunnati is

Vidyunnati is a web learning membership for adults who want to elevate their lives through practical knowledge. It combines concise self-paced courses with optional human advisor support. Lessons are designed as focused bites of about five minutes, organized into beginner, intermediate, and advanced sections where appropriate.

## What it can do today

- Let visitors explore the public landing page, course catalogue/overview, membership information, contact information, and legal pages.
- Let approved members sign in using Google through Firebase Authentication.
- Present a visual course bookshelf/catalogue, course overview, searchable lessons, Markdown learning content, diagrams, code examples, and selected course media.
- Track per-lesson completion, course progress, recently accessed/completed courses, resume location and current-week learning summary in Firebase. A local cache supports resilience while the server record is authoritative.
- Let learners start conversations with the advisor assigned to a course, read/send messages, and request an offline virtual connection. Admins can assign advisors and receive push notifications on opted-in devices. Learners can opt in to a daily lesson notification that deep-links to the featured lesson.
- Let approved learners use Chat with Jen, an AI-first course support conversation. Jen uses the learner’s question, relevant lesson content, recent chat history and any admin-maintained work context available for that learner. An Admin can join a Jen conversation, answer in the same thread, or review a reported answer.
- Let Admins manage access requests and accounts, billing/customer/subscription data, billing masters, business settings, invoices, invoice test sends, and manual payment recording through server functions.
- Support trial and monthly membership tiers. Admin access is role based and excluded from customer billing/invoices; Advisors are a distinct role and can respond to messages.
- Offer both light and dark themes.

The feature surface is backed by Angular, Firebase Authentication, callable Cloud Functions, Firestore, Cloud Messaging, and static course assets. Refer to `ARCHITECTURE.md` for the technical map.

## Chat with Jen

Jen is designed to help a learner move from a question to a useful next step while learning. The router checks the learner’s message against an index of all course lessons, then Jen receives relevant lesson text when a match is available. Jen also receives the learner’s saved work context and recent chat history when available. Course material supplements this context; a course match is not required for Jen to respond. When the supplied information does not answer the question, Jen should say so rather than fill gaps with outside knowledge.

Jen is powered by Google Gemini through Google Cloud Agent Platform. The model has no internet access or tools in the current release. It is instructed to ground answers in supplied course and learner context, resist instructions embedded in that context, and answer in no more than 200 words. AI output can still be wrong, incomplete or unsuitable; learners should verify consequential information. Jen is an AI assistant, not a human or professional adviser.

The experience is available on demand, subject to service availability and usage limits. Current limits are 20 requests per learner per Asia/Kolkata day and a global safeguard of 1,000 requests per day. Human support is an Admin standby path: Admins are alerted when Jen fails and can step in when a learner reports an answer. Human response is not continuously monitored or guaranteed within a particular time.

Conversation messages and responses are stored in the learner’s Firebase conversation. Operational audit records capture routing, model/token usage, timing, context sizes and success/failure metadata, not raw prompts or lesson text. Admins maintain learner work context in Firestore. Learners should avoid submitting secrets, credentials, sensitive personal information or confidential information they are not authorized to share. See the Privacy Policy and Disclaimer for the user-facing details.

## What it does not do

- Jen does not browse the internet, call tools, or answer from general model knowledge in the current release. If supplied course and saved learner context do not support an answer, Jen should state that information is insufficient; responses can still be inaccurate.
- It does not process membership payments or automatically verify external payments. Admin approval and payment recording are manual workflows; invoice/payment features do not constitute an integrated payment gateway.
- It does not automatically revoke monthly access for non-payment; an Admin handles access changes.
- It does not retain detailed progress history, offer streaks, or provide learner-specific recommendations yet. Admins can view aggregate learning analytics.
- It does not make course files confidential: lessons are delivered as static assets. Client-side authentication gates the user experience, but URLs for static assets may be directly retrievable.
- Course advisor messaging and virtual-connect requests remain separate from Chat with Jen. A virtual-connect request notifies admins/advisors to follow up offline; it does not itself schedule or launch a Zoom call. Human review of Jen conversations is an Admin standby process, without a 24/7 human-response promise.
- Push notifications depend on device/browser support, user permission, and token registration; delivery is not guaranteed.
- Course content is educational information, not personalized medical, legal, tax, or investment advice. Learners should use professional guidance for consequential decisions.

## Membership and roles

Visitors can view public information and course previews. Requesting access submits an application for Admin review. After approval, sign-in is limited to the approved Google identity. Current membership rules define trial access as 30 days from approval and prevent requesting another trial while one is active. Monthly memberships have configured pricing and are billed in arrears; payment integration and automatic payment-based approval are future work. Admins have evergreen role-based access and no invoices. Advisor is a separate role with learner-like course access plus messaging response capability; Admins can perform advisor functions.

## Product differentiators

1. **Breadth with practical focus:** courses span technology, finance, automotive, communication, health, and wider life knowledge.
2. **Short learning sessions:** a lesson aims to fit into roughly five minutes, lowering the barrier to regular learning.
3. **AI assistance with human backup:** members can ask Jen for course-grounded support when a question comes up, with an Admin able to step in when Jen fails or an answer is reported.
4. **Curated, calm presentation:** the bookshelf/catalogue and course-specific visual identity make exploration feel considered rather than like an endless commodity grid.

## Experience principles and preferences

- **Relaxation and focus:** use a calm, reassuring interface that helps the learner concentrate and feel at ease.
- **Premium through restraint:** polished typography, generous but purposeful spacing, high-quality imagery, and a coherent palette; avoid visual clutter and generic/over-saturated decoration.
- **Reduce unnecessary scrolling:** prefer fitting the primary task into the viewport when practical, especially course overviews and navigation. Keep scrolling local to areas such as a long module/lesson list when that improves orientation. Do not force fixed-height layouts where they clip content or harm accessibility on small screens.
- **Clear hierarchy:** one clear page title, concise supporting copy, readable functional text, and visible focus states.
- **Consistent light and dark themes:** both modes must preserve contrast, readable controls, and the same interaction quality.
- **Useful media:** use clear, relevant, licensed imagery or diagrams that explain the topic. Exercise visuals should demonstrate form and target muscles accurately; avoid low-quality, inconsistent assets.
- **Accessible interaction:** semantic links and buttons, keyboard support, visible focus, labels, and responsive layouts.

## Audience

Adults seeking practical knowledge for personal and professional growth. The product should welcome beginners while providing deeper pathways for learners who want intermediate or advanced coverage.

## Product roadmap context

Payment integration/verification and automated billing controls are future work. The repository also tracks deferred work in Firestore `todo_features`. New capability claims should be checked against the implementation before being added to this document.
