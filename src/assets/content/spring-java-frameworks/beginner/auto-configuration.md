# What Auto-Configuration Does

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Boot inspects the classpath, configuration, and existing beans to supply sensible defaults. It backs off when explicit application choices are present. The result depends on dependencies, so adding a starter can change behavior even before you edit Java code.

## Apply the idea

Add one starter and inspect what beans or endpoints appear. Use the condition evaluation report when behavior surprises you.

## Try it

Which dependency caused a feature to be configured?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
