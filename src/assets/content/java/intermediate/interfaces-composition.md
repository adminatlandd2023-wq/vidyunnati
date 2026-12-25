# Interfaces and Composition

**Outcome:** Explain and use interfaces and composition in a small Java program.

## Core idea

An interface specifies behavior without fixing one implementation. Composition lets an object delegate to another object; it often keeps designs simpler than a deep inheritance chain. Depend on the smallest useful contract.

## Apply the idea

Define a `Notifier` interface with email and test implementations. Inject it into a service and switch behavior without changing the service method.

## Try it

When does an interface make a test easier?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
