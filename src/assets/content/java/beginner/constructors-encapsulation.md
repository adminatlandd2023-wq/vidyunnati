# Constructors and Encapsulation

**Outcome:** Explain and use constructors and encapsulation in a small Java program.

## Core idea

A constructor establishes a valid starting state. Keep fields private and require callers to use methods that preserve invariants. A setter for every field is not automatically good design if it permits impossible combinations.

## Apply the idea

Create a `Book` that requires a nonblank title. Decide whether an empty title should fail immediately or be repaired later, and explain the tradeoff.

## Try it

Which method should enforce a rule that balance cannot become negative?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Constructors and Encapsulation**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Constructors and Encapsulation** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
