# Vidyunnati Product

## What Vidyunnati is

Vidyunnati is a web learning membership for adults who want to elevate their lives through practical knowledge. It combines concise self-paced courses with optional human advisor support. Lessons are designed as focused bites of about five minutes, organized into beginner, intermediate, and advanced sections where appropriate.

## What it can do today

- Let visitors explore the public landing page, course catalogue/overview, membership information, contact information, and legal pages.
- Let approved members sign in using Google through Firebase Authentication.
- Present a visual course bookshelf/catalogue, course overview, searchable lessons, Markdown learning content, diagrams, code examples, and selected course media.
- Track course completion and recently accessed courses locally in the browser. This progress is not currently a cross-device Firestore record.
- Let learners start conversations with the advisor assigned to a course, read/send messages, and request an offline virtual connection. Admins can assign advisors and receive push notifications on opted-in devices.
- Let Admins manage access requests and accounts, billing/customer/subscription data, billing masters, business settings, invoices, invoice test sends, and manual payment recording through server functions.
- Support trial and monthly membership tiers. Admin access is role based and excluded from customer billing/invoices; Advisors are a distinct role and can respond to messages.
- Offer both light and dark themes.

The feature surface is backed by Angular, Firebase Authentication, callable Cloud Functions, Firestore, Cloud Messaging, and static course assets. Refer to `ARCHITECTURE.md` for the technical map.

## What it does not do

- It does not currently provide an AI course tutor or model-generated answers.
- It does not process membership payments or automatically verify external payments. Admin approval and payment recording are manual workflows; invoice/payment features do not constitute an integrated payment gateway.
- It does not automatically revoke monthly access for non-payment; an Admin handles access changes.
- It does not currently sync learner lesson progress across devices or provide a server-backed learning analytics profile.
- It does not make course files confidential: lessons are delivered as static assets. Client-side authentication gates the user experience, but URLs for static assets may be directly retrievable.
- Advisor support is optional and human-led; a virtual-connect request notifies admins/advisors to follow up offline. It does not itself schedule or launch a Zoom call.
- Push notifications depend on device/browser support, user permission, and token registration; delivery is not guaranteed.
- Course content is educational information, not personalized medical, legal, tax, or investment advice. Learners should use professional guidance for consequential decisions.

## Membership and roles

Visitors can view public information and course previews. Requesting access submits an application for Admin review. After approval, sign-in is limited to the approved Google identity. Current membership rules define trial access as 30 days from approval and prevent requesting another trial while one is active. Monthly memberships have configured pricing and are billed in arrears; payment integration and automatic payment-based approval are future work. Admins have evergreen role-based access and no invoices. Advisor is a separate role with learner-like course access plus messaging response capability; Admins can perform advisor functions.

## Product differentiators

1. **Breadth with practical focus:** courses span technology, finance, automotive, communication, health, and wider life knowledge.
2. **Short learning sessions:** a lesson aims to fit into roughly five minutes, lowering the barrier to regular learning.
3. **Independent learning plus human help:** members can learn on their own and contact an advisor when a second perspective would help.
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
