# Keep Business Rules in Services

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A service coordinates a use case and enforces domain rules. It should not depend on a web request object unless the domain genuinely needs that concept. Constructor-injected collaborators make behavior testable without booting the whole server.

## Apply the idea

Move a duplicate-title check from a controller into a service, then write a test using a fake repository.

## Try it

Can the same rule run from a scheduled job later?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Keep Business Rules in Services**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Keep Business Rules in Services** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
