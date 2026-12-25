# Read a Maven POM

**Outcome:** Read and improve a Java build using this concept.

## Core idea

`pom.xml` identifies a project with group, artifact, and version coordinates. It also records packaging, dependencies, plugins, and inherited configuration. Maven conventions reduce the amount of custom build logic needed.

## Apply the idea

Locate `src/main/java`, `src/test/java`, and the output directory. Read one dependency coordinate and explain each part.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```xml
<groupId>org.example</groupId>
<artifactId>reading-log</artifactId>
<version>1.0.0</version>
```

## Try it

Which value identifies the published artifact?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
