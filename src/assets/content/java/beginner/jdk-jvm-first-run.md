# JDK, JVM and Your First Run

**Outcome:** Explain and use jdk, jvm and your first run in a small Java program.

## Flow at a glance

```mermaid
flowchart LR
  A["Java source file"] --> B["JDK compiler"]
  B --> C["Bytecode class file"]
  C --> D["JVM executes program"]
```

## Core idea

The JDK supplies the compiler and tools; the JVM executes compiled bytecode. A source file is not the same thing as a running program. Verify both `java --version` and `javac --version` before following examples, and use one supported JDK consistently within a project.

## Apply the idea

Compile a tiny class, run it, then change the printed message. Observe the `.class` output and the difference between compilation errors and runtime errors.

## Try it

Explain what the compiler does before the JVM starts.

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
