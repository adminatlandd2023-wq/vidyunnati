# Make Failures Diagnosable

**Outcome:** Capture enough context to investigate a failed journey safely.

A production error message should help a learner recover. A diagnostic record should help the team find the cause. Keep these concerns separate. For a failed course load, show a retry action, while logging the route, operation name, error category, and a request identifier. Avoid logging passwords, access tokens, full message text, or unnecessary personal details.

Angular's `ErrorHandler` can centralize uncaught frontend errors. Expected errors, such as an API timeout, should usually be handled near the feature so the page can show a useful state. Link frontend errors to backend request identifiers when possible.

## Try it

Define one error event for a failed lesson fetch. Include the fields you need to diagnose it and remove any sensitive value that does not help.

**Remember:** A clear recovery path and a useful diagnostic trail serve different people.

Source: [Angular unhandled errors guidance](https://angular.dev/best-practices/error-handling). Reviewed 25 December 2026.
