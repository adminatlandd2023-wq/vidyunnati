# Streams as Pipelines

**Outcome:** Explain and use streams as pipelines in a small Java program.

## Flow at a glance

```mermaid
flowchart LR
  A["Source collection"] --> B["filter"]
  B --> C["map"]
  C --> D["Terminal operation"]
  D --> E["Result"]
```

## Core idea

A stream describes transformations such as filter, map, and collect. Intermediate operations are lazy until a terminal operation requests a result. Streams are best for data transformations; loops remain useful for stateful control flow.

## Apply the idea

Filter positive amounts, map to tax-adjusted totals, and collect a new list. Keep the source list unchanged.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
List<Integer> positives = values.stream()
    .filter(value -> value > 0)
    .toList();
```

## Try it

Which operation causes the pipeline to run?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
