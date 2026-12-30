# Make Failures Diagnosable

**Outcome:** Capture enough context to investigate a failed journey safely.

A production error message should help a learner recover. A diagnostic record should help the team find the cause. Keep these concerns separate. For a failed course load, show a retry action, while logging the route, operation name, error category, and a request identifier. Avoid logging passwords, access tokens, full message text, or unnecessary personal details.

Angular's `ErrorHandler` can centralize uncaught frontend errors. Expected errors, such as an API timeout, should usually be handled near the feature so the page can show a useful state. Link frontend errors to backend request identifiers when possible.

## Try it

Define one error event for a failed lesson fetch. Include the fields you need to diagnose it and remove any sensitive value that does not help.

**Remember:** A clear recovery path and a useful diagnostic trail serve different people.

Source: [Angular unhandled errors guidance](https://angular.dev/best-practices/error-handling). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Make Failures Diagnosable**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Make Failures Diagnosable** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
