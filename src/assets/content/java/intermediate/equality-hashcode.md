# Equality and Hash Codes

**Outcome:** Explain and use equality and hash codes in a small Java program.

## Core idea

`equals` defines logical equality for objects. When two objects compare equal, their `hashCode` results must agree so hash-based collections work correctly. Records provide value-based implementations by default; mutable keys can still break a map.

## Apply the idea

Create two equivalent records and place them in a `HashSet`. Compare the size with a class that has no custom equality.

## Try it

Why should a map key remain stable after insertion?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
