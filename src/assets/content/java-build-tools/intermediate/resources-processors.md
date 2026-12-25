# Resources and Annotation Processing

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Build tools copy resources and may run annotation processors that generate source code. Generated outputs should have declared inputs and destinations so incremental builds know when to rerun them. Avoid editing generated files by hand.

## Apply the idea

Trace a configuration resource from source to the packaged JAR and identify any generated Java source folder.

## Try it

Which step produced this file?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
