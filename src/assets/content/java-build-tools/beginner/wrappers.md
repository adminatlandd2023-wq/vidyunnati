# Use Project Wrappers

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A wrapper runs the build tool version selected by the project, reducing machine-to-machine differences. Commit wrapper scripts and supporting files, and verify downloaded distributions and wrapper changes during review.

## Apply the idea

Run `./gradlew` or `mvnw` from the project root rather than a globally installed tool. Compare the version it chooses.

## Try it

How can a wrapper improve a CI build?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Use Project Wrappers**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Use Project Wrappers** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
