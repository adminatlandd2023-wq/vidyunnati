# Ant Classpaths and Dependency Help

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Ant does not supply Maven-style dependency resolution by itself. Legacy builds may use explicit classpaths or Apache Ivy. Make paths and versions visible; hidden machine-local JARs make CI and upgrades fragile.

## Apply the idea

List every JAR used by an Ant `javac` task and identify where each comes from.

## Try it

Could a fresh machine build without manual copying?

**Further reading:** [Official build-tool documentation](https://ant.apache.org/manual/). Reviewed 25 December 2026.
