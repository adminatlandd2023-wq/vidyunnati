# Quarkus Injection and Extensions

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

Quarkus uses a CDI-based injection model and extensions that bring capabilities into the build. Injection scopes affect object lifetime, and extension choice can configure runtime behavior. Compare the actual bean lifecycle and test conventions rather than assuming Spring annotations translate directly.

## Apply the idea

Create one Quarkus service and inject it into a REST resource. Identify the extension that supplies HTTP support and the test harness.

## Try it

Which part of the dependency graph is resolved at build time?

**Further reading:** [Official framework documentation](https://quarkus.io/guides/getting-started/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Quarkus Injection and Extensions**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Quarkus Injection and Extensions** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
