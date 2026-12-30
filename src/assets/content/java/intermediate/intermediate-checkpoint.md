# Intermediate Checkpoint

**Outcome:** Explain and use intermediate checkpoint in a small Java program.

## Core idea

Build a reading log with a repository interface, an in-memory implementation, and a list of book records. Search by author and return an optional result. Keep storage, business rules, and display code separate.

## Apply the idea

Write tests for duplicate IDs, an unknown author, and a normal search. Then swap the repository implementation without changing the caller.

## Try it

Which boundary lets storage change independently?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Intermediate Checkpoint**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Intermediate Checkpoint** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
