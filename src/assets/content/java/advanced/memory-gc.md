# Memory and Garbage Collection

**Outcome:** Explain and use memory and garbage collection in a small Java program.

## Core idea

Garbage collection reclaims unreachable objects; it does not close files or sockets. Allocation rate, object lifetimes, and retained references influence memory pressure. A memory leak in Java often means objects remain reachable unexpectedly.

## Apply the idea

Inspect a cache that never evicts entries. Explain why GC cannot reclaim its values even after the original request ends.

## Try it

Which reference keeps the object alive?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
