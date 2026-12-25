# Profile Build Performance

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Slow builds can come from dependency resolution, configuration, annotation processing, tests, or unnecessary task execution. Measure on a clean and warm build separately. Avoid changing many optimisations at once.

## Apply the idea

Record baseline timing, identify the slowest task, improve one cause, and rerun the same workload.

## Try it

Did the change improve developer feedback or only one benchmark?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
