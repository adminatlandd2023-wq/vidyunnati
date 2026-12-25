# Keep Business Rules in Services

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A service coordinates a use case and enforces domain rules. It should not depend on a web request object unless the domain genuinely needs that concept. Constructor-injected collaborators make behavior testable without booting the whole server.

## Apply the idea

Move a duplicate-title check from a controller into a service, then write a test using a fake repository.

## Try it

Can the same rule run from a scheduled job later?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
