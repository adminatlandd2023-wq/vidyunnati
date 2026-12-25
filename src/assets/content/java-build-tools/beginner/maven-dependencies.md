# Maven Dependencies and Scopes

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A dependency scope describes where a library is needed, such as compile, runtime, or test. Transitive dependencies can pull in more artifacts than the direct POM shows. Check the tree when versions or classpaths surprise you.

## Apply the idea

Add a test-only library and inspect the dependency tree. Confirm the library is not needed by production code.

## Try it

Which dependency introduced a conflicting version?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
