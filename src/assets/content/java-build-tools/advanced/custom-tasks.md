# Design a Correct Custom Task

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A custom task should declare inputs, outputs, and dependencies, and avoid reading mutable project state at execution time. Typed properties and lazy providers make Gradle configuration more predictable.

## Apply the idea

Design a task that generates a manifest from a known source file. Declare input and output paths, then test a second unchanged run.

## Try it

Can Gradle safely skip or cache this task?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Design a Correct Custom Task**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Design a Correct Custom Task** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
