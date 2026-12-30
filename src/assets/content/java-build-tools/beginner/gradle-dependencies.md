# Gradle Dependency Configurations

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Gradle dependencies belong to configurations such as `implementation`, `api`, `runtimeOnly`, and `testImplementation`. The configuration influences compilation and publication behavior. Repositories say where artifacts are resolved.

## Apply the idea

Put a testing library under `testImplementation` and confirm main code cannot rely on it. Inspect the dependency report.

## Try it

Why should a library used only in tests stay out of runtime?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Gradle Dependency Configurations**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Gradle Dependency Configurations** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
