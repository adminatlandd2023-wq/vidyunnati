# Micronaut Compile-Time Injection

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

Micronaut processes bean and injection metadata during compilation. This can reduce runtime scanning but means annotation processing is a critical build step. Configuration and scopes still need clear design.

## Apply the idea

Create a service with a required constructor dependency and compile it. Remove the dependency to observe the build or startup failure.

## Try it

What metadata did compilation generate?

**Further reading:** [Official framework documentation](https://docs.micronaut.io/index.html). Reviewed 25 December 2026.
