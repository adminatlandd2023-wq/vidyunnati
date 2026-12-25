# Tests and Quality Gates

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A build should run the tests and checks needed to protect the product. Separate fast unit tests from slower integration checks when the distinction helps feedback. CI must fail on a meaningful test failure, not only compilation.

## Apply the idea

Break one test deliberately and confirm `mvn verify` or `gradlew check` fails with a useful report.

## Try it

Which command is the project's real acceptance gate?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
