# Gradle Build Anatomy

**Outcome:** Read and improve a Java build using this concept.

## Core idea

`settings.gradle` or `settings.gradle.kts` names the project and includes subprojects. A build script applies plugins, declares dependencies, and configures tasks. Kotlin and Groovy DSLs express the same Gradle model with different syntax.

## Apply the idea

Identify the settings file, build script, wrapper, and source folders. Run the built-in `tasks` command to inspect available work.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```kotlin
plugins { java }
repositories { mavenCentral() }
```

## Try it

Which file declares a second subproject?

**Further reading:** [Official build-tool documentation](https://docs.gradle.org/current/userguide/). Reviewed 25 December 2026.
