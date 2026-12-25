# Pagination and Query Cost

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Returning every row grows slower and uses more memory as data grows. Pagination limits the response, but sorting must be stable and indexed when possible. Counting every row can be expensive; use the API shape that matches product needs.

## Apply the idea

Design a `GET /books?page=...` request. Test empty pages, invalid page size, and consistent ordering when two books share a title.

## Try it

What happens when a new row arrives between page requests?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
