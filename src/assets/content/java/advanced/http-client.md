# HTTP Client Boundaries

**Outcome:** Explain and use http client boundaries in a small Java program.

## Core idea

The JDK HTTP client sends requests and returns responses; the remote service can fail, delay, or return unexpected data. Set sensible timeouts, handle status codes, and avoid logging secrets. Reuse the client rather than rebuilding it for every request.

## Apply the idea

Design a GET request that handles success, 404, and timeout separately. Decide which errors deserve retry.

## Try it

What would a caller receive after a failed request?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **HTTP Client Boundaries**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **HTTP Client Boundaries** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
