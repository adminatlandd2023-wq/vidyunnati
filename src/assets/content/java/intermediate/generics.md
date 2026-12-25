# Generics and Type Safety

**Outcome:** Explain and use generics and type safety in a small Java program.

## Core idea

Generics let a class or method express the element type it handles. `List<String>` catches a wrong insertion at compile time and reduces casts. Wildcards describe variance, but begin with simple type parameters and readable signatures.

## Apply the idea

Write a method that returns the first item of a `List<T>` or reports it empty. Try calling it with strings and numbers.

## Try it

What error moves from runtime to compilation when you use generics?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
