# Design a Correct Custom Task

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A custom task should declare inputs, outputs, and dependencies, and avoid reading mutable project state at execution time. Typed properties and lazy providers make Gradle configuration more predictable.

## Apply the idea

Design a task that generates a manifest from a known source file. Declare input and output paths, then test a second unchanged run.

## Try it

Can Gradle safely skip or cache this task?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
