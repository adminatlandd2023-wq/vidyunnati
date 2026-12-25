# Vert.x and Event Loops

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

Vert.x uses event loops for nonblocking operations. A blocking database call or heavy computation on an event-loop thread can delay many unrelated requests. Use worker execution or a suitable client for blocking work.

## Apply the idea

Mark every blocking step in a sample request handler and decide which can move off the event loop.

## Try it

How would one slow handler affect other requests?

**Further reading:** [Official framework documentation](https://vertx.io/docs/guides/advanced-vertx-guide/). Reviewed 25 December 2026.
