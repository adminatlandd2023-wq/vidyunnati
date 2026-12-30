# Transaction Boundaries

**Outcome:** Use this idea to make a better framework decision or implementation.

## Flow at a glance

```mermaid
flowchart TD
  A["Service method enters transaction"] --> B["Update inventory"]
  B --> C["Create order"]
  C --> D{"Method succeeds?"}
  D -->|Yes| E["Commit"]
  D -->|No| F["Roll back"]
```

## Core idea

A transaction groups database changes that must succeed or fail together. In Spring, method-level transaction behavior depends on proxying and the call path. Keep the transaction around one coherent use case; external network calls inside it can hold resources too long.

## Apply the idea

Sketch a checkout operation that updates inventory and creates an order. Decide where the transaction begins and what happens when the second write fails.

## Try it

Which changes must be atomic?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Transaction Boundaries**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Transaction Boundaries** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
