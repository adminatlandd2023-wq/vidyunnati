# Strings and Text

**Outcome:** Explain and use strings and text in a small Java program.

## Core idea

`String` is an immutable object: methods such as `trim` or `replace` return a new value. Use `equals` for content comparison rather than `==`, which compares references. Strings may contain Unicode text, so character count and user-visible letters can differ.

## Apply the idea

Normalize a name by trimming spaces, then compare it with expected input using `equalsIgnoreCase` if case should not matter. Keep the original unchanged.

## Try it

Why can two strings look equal but fail a `==` test?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Strings and Text**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Strings and Text** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
