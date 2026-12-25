# Repositories and Spring Data

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Spring Data offers repository interfaces for common persistence operations. It can reduce boilerplate, but query behavior, indexes, and transaction boundaries still matter. Return data to the service layer in a way that makes absence explicit.

## Apply the idea

Sketch a repository method for finding a book by ISBN. Decide whether duplicate ISBNs are legal and where uniqueness is enforced.

## Try it

What happens if no row matches?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
