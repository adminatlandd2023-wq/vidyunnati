# Integration Tests With Real Boundaries

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Mocking every layer can hide configuration and SQL errors. An integration test uses a realistic application context and, where useful, a disposable database. Keep data setup isolated so tests do not depend on order.

## Apply the idea

Test a repository query against a test database, then call the endpoint and verify the resulting status and body.

## Try it

Which failure would only appear when components are assembled?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
