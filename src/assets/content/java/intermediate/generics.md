# Generics and Type Safety

**Outcome:** Explain and use generics and type safety in a small Java program.

## Core idea

Generics let a class or method express the element type it handles. `List<String>` catches a wrong insertion at compile time and reduces casts. Wildcards describe variance, but begin with simple type parameters and readable signatures.

## Apply the idea

Write a method that returns the first item of a `List<T>` or reports it empty. Try calling it with strings and numbers.

## Try it

What error moves from runtime to compilation when you use generics?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Generics and Type Safety**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Generics and Type Safety** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
