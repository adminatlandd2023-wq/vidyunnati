# Jakarta EE Specifications and Runtimes

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

Jakarta EE is a set of specifications implemented by compatible runtimes. CDI, REST, Persistence, and Validation describe contracts, while a selected server supplies concrete behavior. This separation can improve portability but still requires compatibility testing.

## Apply the idea

List the APIs used by a service and the runtime implementing each. Move one simple endpoint between implementations in a small proof of concept.

## Try it

Which behavior is specified, and which is vendor-specific?

**Further reading:** [Official framework documentation](https://jakarta.ee/learn/jakartaee-tutorial/current/intro/overview/overview.html). Reviewed 25 December 2026.
