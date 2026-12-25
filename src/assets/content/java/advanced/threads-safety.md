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
