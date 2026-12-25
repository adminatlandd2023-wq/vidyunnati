# Modernise an Ant Build Carefully

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A legacy Ant build may encode years of packaging details. Inventory targets, inputs, outputs, and external JARs before translating to Maven or Gradle. Run old and new builds against the same test suite and compare artifacts.

## Apply the idea

Migrate one target at a time, beginning with compilation and tests, while preserving a rollback route.

## Try it

Which behavior would a simple XML-to-DSL rewrite miss?

**Further reading:** [Official build-tool documentation](https://ant.apache.org/manual/). Reviewed 25 December 2026.
