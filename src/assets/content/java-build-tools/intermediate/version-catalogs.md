# Gradle Version Catalogs

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A version catalog centralizes dependency aliases and versions. It improves consistency and discoverability, but it does not automatically solve version conflicts in the resolved graph. Inspect dependency insight when versions differ from declarations.

## Apply the idea

Create aliases for two libraries and use them in separate subprojects.

## Try it

Which transitive dependency changed the selected version?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
