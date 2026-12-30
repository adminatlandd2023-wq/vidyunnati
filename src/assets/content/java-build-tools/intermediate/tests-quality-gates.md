# Tests and Quality Gates

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A build should run the tests and checks needed to protect the product. Separate fast unit tests from slower integration checks when the distinction helps feedback. CI must fail on a meaningful test failure, not only compilation.

## Apply the idea

Break one test deliberately and confirm `mvn verify` or `gradlew check` fails with a useful report.

## Try it

Which command is the project's real acceptance gate?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Tests and Quality Gates**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Tests and Quality Gates** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
