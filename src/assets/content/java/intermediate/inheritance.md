# Inheritance with Restraint

**Outcome:** Explain and use inheritance with restraint in a small Java program.

## Core idea

A subclass inherits accessible behavior and can override methods, but inheritance creates a strong coupling. Use it when the subtype truly satisfies the parent contract; do not inherit merely to reuse a few lines.

## Apply the idea

Compare `Car extends Vehicle` with `Car has Engine`. Identify which relationship is stable under new requirements.

## Try it

Could every caller safely use the subtype where the parent is expected?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
