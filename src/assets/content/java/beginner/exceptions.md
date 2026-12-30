# Exceptions and Recovery

**Outcome:** Explain and use exceptions and recovery in a small Java program.

## Flow at a glance

```mermaid
flowchart TD
  A["Call method"] --> B{"Failure thrown?"}
  B -->|No| C["Return value"]
  B -->|Yes| D["Find matching handler"]
  D --> E["Handle or propagate"]
```

## Core idea

An exception reports that a normal operation could not finish. Catch an error where you can add context or recover; do not swallow it silently. Use `try` with resources for closeable files and streams so cleanup still occurs when work fails.

## Apply the idea

Parse input from a user. Test valid text and an invalid number, then provide a useful message without treating bad input as a programming crash.

## Try it

Why is `catch (Exception ignored)` risky?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Exceptions and Recovery**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Exceptions and Recovery** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
