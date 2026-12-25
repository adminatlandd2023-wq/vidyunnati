# Modules and API Boundaries

**Outcome:** Explain and use modules and api boundaries in a small Java program.

## Core idea

The Java module system declares required modules and exported packages. Even without modules, package boundaries and narrow public APIs help prevent accidental coupling. Reflection and deep access need deliberate consideration.

## Apply the idea

Separate a domain package from an adapter package. List the minimum types that another module must see.

## Try it

Which implementation detail can remain private?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
