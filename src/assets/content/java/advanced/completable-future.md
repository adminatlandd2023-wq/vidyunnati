# Asynchronous Composition

**Outcome:** Explain and use asynchronous composition in a small Java program.

## Core idea

`CompletableFuture` can combine asynchronous steps and handle failure without blocking at every stage. Long chains become difficult when errors are ignored or thread pools are implicit. Keep cancellation and timeouts visible at boundaries.

## Apply the idea

Model two independent data fetches whose results are combined. Add a timeout and an error path that records what failed.

## Try it

Where will a failure be observed?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
