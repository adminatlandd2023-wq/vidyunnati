# Incremental Work and Build Cache

**Outcome:** Read and improve a Java build using this concept.

## Core idea

An up-to-date check compares inputs and outputs within a workspace. A build cache can reuse task outputs across workspaces when task declarations are correct. Incorrect input declarations risk stale artifacts, so optimisation must preserve correctness.

## Apply the idea

Change one source file and identify which tasks rerun. Then compare behavior on a clean checkout with a configured cache.

## Try it

Which input would invalidate this task?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
