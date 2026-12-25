# Gradle Multi-Project Builds

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A settings file includes subprojects, each with its own build logic. A project dependency establishes build order and a classpath relationship. Keep shared code in a real module rather than copying source folders.

## Apply the idea

Add an `api` module used by `app`, then run a task for `app`. Observe Gradle build `api` first.

## Try it

What happens if a dependency cycle is introduced?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
