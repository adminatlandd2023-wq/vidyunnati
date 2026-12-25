# Constructors and Encapsulation

**Outcome:** Explain and use constructors and encapsulation in a small Java program.

## Core idea

A constructor establishes a valid starting state. Keep fields private and require callers to use methods that preserve invariants. A setter for every field is not automatically good design if it permits impossible combinations.

## Apply the idea

Create a `Book` that requires a nonblank title. Decide whether an empty title should fail immediately or be repaired later, and explain the tradeoff.

## Try it

Which method should enforce a rule that balance cannot become negative?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
