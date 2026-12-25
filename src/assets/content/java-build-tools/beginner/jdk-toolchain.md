# JDK Versus Build Tool

**Outcome:** Read and improve a Java build using this concept.

## Core idea

The JDK supplies `javac` and runtime tools; Maven, Gradle, and Ant coordinate tasks and dependencies. A build may run on one JDK while compiling for another target, so verify the configured toolchain and bytecode target.

## Apply the idea

Run `java --version` and the project build tool version command. Compare the JDK each reports.

## Try it

Why can an IDE compile while CI fails?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
