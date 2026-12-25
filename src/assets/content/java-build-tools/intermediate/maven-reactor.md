# Maven Reactor Modules

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A multi-module Maven build uses an aggregator POM and a reactor to order modules according to dependencies. Modules can publish separate artifacts while sharing a coordinated build. Avoid a single giant module when boundaries are real.

## Apply the idea

Split an API and implementation into modules, then build from the aggregator root.

## Try it

Which module must compile first?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
