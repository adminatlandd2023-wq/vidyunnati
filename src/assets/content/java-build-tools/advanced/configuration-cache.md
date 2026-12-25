# Gradle Configuration Cache

**Outcome:** Read and improve a Java build using this concept.

## Core idea

The configuration cache can reuse a previous configured task graph when configuration inputs are unchanged. Custom plugins and tasks must avoid unsupported access patterns. Treat warnings as defects to investigate, not noise to suppress.

## Apply the idea

Enable the cache for one task, run twice, and inspect the report if reuse fails.

## Try it

What build configuration input changed between runs?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/configuration_cache.html). Reviewed 25 December 2026.
