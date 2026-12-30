# Supply Chain and Provenance

**Outcome:** Read and improve a Java build using this concept.

## Core idea

A software bill of materials lists components in an artifact; provenance records how it was built. Neither replaces code review or vulnerability triage. Restrict repository credentials and inspect unexpected build script changes.

## Apply the idea

For a release artifact, identify its dependency list, JDK, build command, and source commit.

## Try it

Can you trace an artifact back to its inputs?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Supply Chain and Provenance**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Supply Chain and Provenance** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
