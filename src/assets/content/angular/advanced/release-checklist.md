# Release a Learning Hub

**Outcome:** Connect the course concepts in a small production review.

Your Learning Hub can now include a catalogue, a course route, a completion control, a question form, and a service that loads data. Keep the final exercise small enough to review carefully. Choose one user journey: open a course, complete a lesson, return to the catalogue, and resume it.

Before release, check four things. First, the journey works on mobile and with keyboard navigation. Second, the loading, empty, and error states are understandable. Third, private data is protected by backend checks and database rules. Fourth, a production build completes and the host serves a direct route refresh correctly.

## Try it

Write a short release note with the journey tested, the environment used, and one known limitation. Ask another person to follow the journey without coaching and record where they get stuck.

**Remember:** A release is ready when the promised outcome works for a real user, including failure paths.

Sources: [Angular deployment guide](https://angular.dev/tools/cli/deployment) and [testing guide](https://angular.dev/guide/testing).
