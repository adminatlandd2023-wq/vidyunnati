# DTOs and API Contracts

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A data transfer object controls what crosses the HTTP boundary. Separating it from the entity lets database schema and public API evolve independently. Mapping code can be simple and explicit for small objects.

## Apply the idea

Remove an internal audit flag from a public response without deleting it from storage. Add a response field while keeping old clients functional.

## Try it

Which fields should never be exposed?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **DTOs and API Contracts**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **DTOs and API Contracts** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
