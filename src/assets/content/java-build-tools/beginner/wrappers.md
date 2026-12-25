# Use Project Wrappers

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A wrapper runs the build tool version selected by the project, reducing machine-to-machine differences. Commit wrapper scripts and supporting files, and verify downloaded distributions and wrapper changes during review.

## Apply the idea

Run `./gradlew` or `mvnw` from the project root rather than a globally installed tool. Compare the version it chooses.

## Try it

How can a wrapper improve a CI build?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
