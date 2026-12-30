# Capstone: Integrate a Learning Hub Slice

**Outcome:** Connect routing, data, state, tests, and release checks in one small feature.

Build a lesson journey with a catalogue entry, a course route, a lesson page, and a completion control. Load course data through a typed service. Keep completion state under one clear owner, show loading and error states, and make the controls usable with a keyboard. Use a mock identity in the exercise so you can focus on the journey; a real deployment needs trusted authorization for private records.

Deliver four pieces: the working route, a component test for completion, an HTTP service test, and a short release note. The release note should name the tested environment, a known limitation, and the next improvement. Check a direct route refresh on your chosen host.

## Try it

Demonstrate this flow to another learner: open the catalogue, choose a course, complete one lesson, leave, and return. Ask them where they hesitated. Record one change you would make based on that observation.

**Remember:** The capstone passes when the whole journey works, including one failure state.

## Review rubric

Before calling the feature complete, check each item:

- **Accessibility:** keyboard navigation, visible focus, labels, meaningful headings, and an announced loading or error state.
- **Architecture:** one clear owner for each piece of state, a narrow feature boundary, and no authorization decision made only in the browser.
- **Reliability:** direct URL refresh, empty data, slow data, failed data, and a retry path all behave deliberately.
- **Testing:** tests assert user-visible behaviour for the component, route, and HTTP boundary rather than only implementation details.
- **Performance:** lazy-load the feature, inspect the bundle budget, and avoid effects or subscriptions that outlive the view.
- **Release:** record the Angular version, browser/device checked, known limitation, and rollback or follow-up step.

Sources: [Angular routing](https://angular.dev/guide/routing), [testing](https://angular.dev/guide/testing), and [deployment](https://angular.dev/tools/cli/deployment). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Capstone: Integrate a Learning Hub Slice**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Capstone: Integrate a Learning Hub Slice** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
