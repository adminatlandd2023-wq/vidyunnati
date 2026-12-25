# Gradle Tasks and Dependencies

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Gradle builds a task graph for the requested work. Plugins add tasks such as compile, test, and jar; tasks can depend on others. A task should declare inputs and outputs so Gradle can decide whether it needs to run.

## Apply the idea

Run `tasks`, then `build`. Observe the tasks that execute and those skipped on an unchanged second run.

## Try it

What does a task depend on before it can run?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
