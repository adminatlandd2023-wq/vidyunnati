# Records and Enums

**Outcome:** Explain and use records and enums in a small Java program.

## Core idea

A record is a concise carrier for immutable data, while an enum models a fixed set of named values. These tools reduce accidental stringly typed states. Records still need validation when a field has rules, and enums should not hide values that can change outside the program.

## Apply the idea

Model an `OrderStatus` enum and a `Receipt` record. Reject a negative total at construction.

## Try it

Which concept has a fixed set of valid options?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Records and Enums**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Records and Enums** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
