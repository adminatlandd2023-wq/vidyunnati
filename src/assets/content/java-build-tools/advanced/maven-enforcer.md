# Enforce Build Policies

**Outcome:** Read and improve a Java build using this concept.

## Core idea

Maven Enforcer rules can reject unsupported JDKs, duplicate classes, or unexpected dependency choices. Policies should express real project constraints and fail with actionable messages.

## Apply the idea

Add a rule for the minimum supported Java version and confirm an incompatible environment fails early.

## Try it

What project invariant is this rule protecting?

**Further reading:** [Official build-tool documentation](https://maven.apache.org/guides/). Reviewed 25 December 2026.
