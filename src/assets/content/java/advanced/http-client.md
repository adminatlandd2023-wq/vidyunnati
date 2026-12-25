# HTTP Client Boundaries

**Outcome:** Explain and use http client boundaries in a small Java program.

## Core idea

The JDK HTTP client sends requests and returns responses; the remote service can fail, delay, or return unexpected data. Set sensible timeouts, handle status codes, and avoid logging secrets. Reuse the client rather than rebuilding it for every request.

## Apply the idea

Design a GET request that handles success, 404, and timeout separately. Decide which errors deserve retry.

## Try it

What would a caller receive after a failed request?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
