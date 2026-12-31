# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adults who want to elevate their lives by gaining practical knowledge through courses.

## Product Purpose

Vidyunnati helps adults learn useful knowledge through concise courses and gives them an option to connect with a human advisor when they need additional guidance.

## Positioning

It combines concise practical courses with optional human advisor support.

## Operating Context

Learners sign in with Firebase Authentication, browse and search courses, complete short lessons, track progress locally, and can message an assigned advisor or request an offline virtual connection. Administrators manage platform accounts, advisor assignments, messaging, and browser push notifications.

## Capabilities and Constraints

- Lessons should take no longer than five minutes.
- Courses are organized into beginner, intermediate, and advanced levels where appropriate.
- Learners can request human advisor support through the website.
- Admins receive browser push notifications for virtual connection requests and advisor messages.
- Course progress is currently stored locally in the browser.
- The application uses Angular and Firebase services for authentication, callable functions, Firestore-backed messaging, and push delivery.
- The interface should feel premium and luxurious while keeping users relaxed and at ease.
- Lesson images and GIFs should be high quality.

## Brand Commitments

The product name is Vidyunnati. Existing UI copy presents learning as practical, calm, and encouraging.

## Evidence on Hand

- Angular application and course content under `src/app` and `src/assets/content`.
- Firebase authentication, messaging, push notification, and callable-function implementation under `src/app`, `functions`, and `public`.
- Course catalog and search index under `src/assets/data`.

## Product Principles

- Make useful knowledge easy to start and easy to sustain.
- Keep lessons focused enough to complete in one short sitting.
- Pair self-directed learning with optional human guidance.
- Make the experience calm, clear, and confidence-building.
- Use high-quality supporting media that improves understanding.
