# DTOs and API Contracts

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A data transfer object controls what crosses the HTTP boundary. Separating it from the entity lets database schema and public API evolve independently. Mapping code can be simple and explicit for small objects.

## Apply the idea

Remove an internal audit flag from a public response without deleting it from storage. Add a response field while keeping old clients functional.

## Try it

Which fields should never be exposed?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
