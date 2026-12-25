# Stable Public APIs

**Outcome:** Explain and use stable public apis in a small Java program.

## Core idea

A public method is a promise to callers. Choose names, null behavior, exceptions, and mutability deliberately. Avoid leaking implementation types across a module boundary because replacing them later becomes costly.

## Apply the idea

Write a short contract for a `findOrder` method, including absent IDs and errors. Ask a peer if the return behavior is unambiguous.

## Try it

What can change internally without affecting callers?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
