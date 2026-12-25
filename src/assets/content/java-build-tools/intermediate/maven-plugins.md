# Maven Plugins and Goals

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A Maven plugin supplies goals that bind to phases or run directly. Plugin versions and configuration affect reproducibility. Avoid relying on implicit defaults when a build must remain stable across tool upgrades.

## Apply the idea

Find the compiler and test plugins in an effective POM. Record which phase invokes each goal.

## Try it

Could a plugin version change without a source change?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
