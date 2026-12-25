# Java Toolchains Across Machines

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A toolchain selects a JDK for compilation or tests independently of the JDK running the build tool. It reduces accidental machine differences when developers have several JDKs installed.

## Apply the idea

Configure a target Java version and verify the produced class compatibility in CI.

## Try it

Which JDK runs the build, and which compiles the code?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
