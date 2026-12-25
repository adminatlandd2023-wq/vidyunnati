# Gradle Dependency Configurations

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Gradle dependencies belong to configurations such as `implementation`, `api`, `runtimeOnly`, and `testImplementation`. The configuration influences compilation and publication behavior. Repositories say where artifacts are resolved.

## Apply the idea

Put a testing library under `testImplementation` and confirm main code cannot rely on it. Inspect the dependency report.

## Try it

Why should a library used only in tests stay out of runtime?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
