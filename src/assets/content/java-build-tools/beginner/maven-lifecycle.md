# Maven Lifecycle Phases

**Outcome:** Read and improve a Java build using this concept.

## Flow at a glance

```mermaid
flowchart LR
  A["validate"] --> B["compile"]
  B --> C["test"]
  C --> D["package"]
  D --> E["verify"]
  E --> F["install"]
```

## Core idea

Maven binds plugin goals to lifecycle phases. Running a later phase such as `package` also runs earlier required phases, including compilation and tests according to the project configuration. `clean` belongs to a separate lifecycle.

## Apply the idea

Compare `mvn test` and `mvn package` on a small project. Observe which outputs exist after each command.

## Try it

Why does `package` normally run tests first?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
