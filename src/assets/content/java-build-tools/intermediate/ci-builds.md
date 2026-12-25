# Builds in Continuous Integration

**Outcome:** Read and improve a Java build using this concept.

## Flow at a glance

```mermaid
flowchart LR
  A["Clean checkout"] --> B["Set JDK and wrapper"]
  B --> C["Resolve dependencies"]
  C --> D["Compile and test"]
  D --> E["Publish artifact"]
```

## Core idea

CI should run from a clean checkout with a declared JDK, wrapper, dependency access, tests, and artifact handling. Cache downloads carefully, but do not rely on a cache for correctness. Record the exact build command.

## Apply the idea

Write a minimal CI sequence and try it in a fresh directory or container.

## Try it

Would the pipeline work if its cache were empty?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
