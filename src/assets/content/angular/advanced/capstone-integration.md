# Capstone: Integrate a Learning Hub Slice

**Outcome:** Connect routing, data, state, tests, and release checks in one small feature.

Build a lesson journey with a catalogue entry, a course route, a lesson page, and a completion control. Load course data through a typed service. Keep completion state under one clear owner, show loading and error states, and make the controls usable with a keyboard. Use a mock identity in the exercise so you can focus on the journey; a real deployment needs trusted authorization for private records.

Deliver four pieces: the working route, a component test for completion, an HTTP service test, and a short release note. The release note should name the tested environment, a known limitation, and the next improvement. Check a direct route refresh on your chosen host.

## Try it

Demonstrate this flow to another learner: open the catalogue, choose a course, complete one lesson, leave, and return. Ask them where they hesitated. Record one change you would make based on that observation.

**Remember:** The capstone passes when the whole journey works, including one failure state.

Sources: [Angular routing](https://angular.dev/guide/routing), [testing](https://angular.dev/guide/testing), and [deployment](https://angular.dev/tools/cli/deployment). Reviewed 25 December 2026.
