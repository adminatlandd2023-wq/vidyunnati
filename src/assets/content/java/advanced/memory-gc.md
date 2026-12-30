# Memory and Garbage Collection

**Outcome:** Explain and use memory and garbage collection in a small Java program.

## Core idea

Garbage collection reclaims unreachable objects; it does not close files or sockets. Allocation rate, object lifetimes, and retained references influence memory pressure. A memory leak in Java often means objects remain reachable unexpectedly.

## Apply the idea

Inspect a cache that never evicts entries. Explain why GC cannot reclaim its values even after the original request ends.

## Try it

Which reference keeps the object alive?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Memory and Garbage Collection**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Memory and Garbage Collection** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
