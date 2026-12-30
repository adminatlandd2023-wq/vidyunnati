# What Auto-Configuration Does

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Boot inspects the classpath, configuration, and existing beans to supply sensible defaults. It backs off when explicit application choices are present. The result depends on dependencies, so adding a starter can change behavior even before you edit Java code.

## Apply the idea

Add one starter and inspect what beans or endpoints appear. Use the condition evaluation report when behavior surprises you.

## Try it

Which dependency caused a feature to be configured?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **What Auto-Configuration Does**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **What Auto-Configuration Does** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
