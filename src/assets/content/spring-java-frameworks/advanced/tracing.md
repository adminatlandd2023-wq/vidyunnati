# Trace Across Boundaries

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A trace connects work across services with context, while metrics show trends and logs add detail. Correlation IDs help join evidence; they must not become a substitute for secure access controls or data minimization.

## Apply the idea

Follow one request from gateway to database and remote API. Mark where trace context is created and propagated.

## Try it

What can you learn when a downstream span is missing?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Trace Across Boundaries**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Trace Across Boundaries** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
