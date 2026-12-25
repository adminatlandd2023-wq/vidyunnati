# Authentication and Authorization

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Authentication establishes who a request represents; authorization decides whether that identity may perform an operation. Roles are a coarse start, while ownership checks often require the actual resource. Never trust a role supplied by the browser.

## Apply the idea

For an order lookup, require both a valid identity and ownership of that order. Test a user trying another user's ID.

## Try it

Does a logged-in user automatically own every resource?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-security/reference/). Reviewed 25 December 2026.
