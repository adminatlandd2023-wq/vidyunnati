# Threads and Shared State

**Outcome:** Explain and use threads and shared state in a small Java program.

## Flow at a glance

```mermaid
flowchart TD
  A["Multiple threads"] --> B["Shared mutable state"]
  B --> C{"Protected access?"}
  C -->|Yes| D["Consistent update"]
  C -->|No| E["Race risk"]
```

## Core idea

Multiple threads may read and write the same object in unexpected orders. Immutable data and clear ownership are often easier to reason about than locks. A race can disappear during debugging, so use tests and observability as evidence.

## Apply the idea

Sketch two threads incrementing one counter. Show how a lost update can happen even though each line looks simple.

## Try it

Which data must be shared, and which can be local?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Threads and Shared State**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Threads and Shared State** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
