# Enforce Build Policies

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Maven Enforcer rules can reject unsupported JDKs, duplicate classes, or unexpected dependency choices. Policies should express real project constraints and fail with actionable messages.

## Apply the idea

Add a rule for the minimum supported Java version and confirm an incompatible environment fails early.

## Try it

What project invariant is this rule protecting?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Enforce Build Policies**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Enforce Build Policies** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
