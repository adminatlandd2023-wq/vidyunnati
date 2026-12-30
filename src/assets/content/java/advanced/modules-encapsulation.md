# Modules and API Boundaries

**Outcome:** Explain and use modules and api boundaries in a small Java program.

## Core idea

The Java module system declares required modules and exported packages. Even without modules, package boundaries and narrow public APIs help prevent accidental coupling. Reflection and deep access need deliberate consideration.

## Apply the idea

Separate a domain package from an adapter package. List the minimum types that another module must see.

## Try it

Which implementation detail can remain private?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Modules and API Boundaries**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Modules and API Boundaries** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
