# Trace Across Boundaries

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A trace connects work across services with context, while metrics show trends and logs add detail. Correlation IDs help join evidence; they must not become a substitute for secure access controls or data minimization.

## Apply the idea

Follow one request from gateway to database and remote API. Mark where trace context is created and propagated.

## Try it

What can you learn when a downstream span is missing?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
