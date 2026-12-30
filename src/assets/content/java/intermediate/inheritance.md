# Inheritance with Restraint

**Outcome:** Explain and use inheritance with restraint in a small Java program.

## Core idea

A subclass inherits accessible behavior and can override methods, but inheritance creates a strong coupling. Use it when the subtype truly satisfies the parent contract; do not inherit merely to reuse a few lines.

## Apply the idea

Compare `Car extends Vehicle` with `Car has Engine`. Identify which relationship is stable under new requirements.

## Try it

Could every caller safely use the subtype where the parent is expected?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Inheritance with Restraint**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Inheritance with Restraint** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
