# Interfaces and Composition

**Outcome:** Explain and use interfaces and composition in a small Java program.

## Core idea

An interface specifies behavior without fixing one implementation. Composition lets an object delegate to another object; it often keeps designs simpler than a deep inheritance chain. Depend on the smallest useful contract.

## Apply the idea

Define a `Notifier` interface with email and test implementations. Inject it into a service and switch behavior without changing the service method.

## Try it

When does an interface make a test easier?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Interfaces and Composition**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Interfaces and Composition** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
