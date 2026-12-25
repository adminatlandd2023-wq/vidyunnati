# Ant Targets and Tasks

**Outcome:** Read and improve a Java build using this concept.

## Flow at a glance

```mermaid
flowchart LR
  A["Run Ant target"] --> B["Run prerequisite targets"]
  B --> C["Execute tasks"]
  C --> D["Create output"]
```

## Core idea

Ant uses an XML build file. Targets name goals and can depend on earlier targets; tasks such as `javac`, `copy`, and `jar` perform concrete actions. Ant gives direct control but generally requires more explicit build wiring.

## Apply the idea

Read an Ant file with `clean`, `compile`, and `jar` targets. Trace the dependencies before running `jar`.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```xml
<target name="jar" depends="compile">
  <jar destfile="dist/app.jar" basedir="build/classes"/>
</target>
```

## Try it

Which target creates the output directory?

**Further reading:** [Official build-tool documentation](https://ant.apache.org/manual/). Reviewed 25 December 2026.
