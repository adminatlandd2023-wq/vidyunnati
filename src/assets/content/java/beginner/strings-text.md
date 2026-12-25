# Strings and Text

**Outcome:** Explain and use strings and text in a small Java program.

## Core idea

`String` is an immutable object: methods such as `trim` or `replace` return a new value. Use `equals` for content comparison rather than `==`, which compares references. Strings may contain Unicode text, so character count and user-visible letters can differ.

## Apply the idea

Normalize a name by trimming spaces, then compare it with expected input using `equalsIgnoreCase` if case should not matter. Keep the original unchanged.

## Try it

Why can two strings look equal but fail a `==` test?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
