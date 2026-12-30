# Jakarta EE Specifications and Runtimes

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

Jakarta EE is a set of specifications implemented by compatible runtimes. CDI, REST, Persistence, and Validation describe contracts, while a selected server supplies concrete behavior. This separation can improve portability but still requires compatibility testing.

## Apply the idea

List the APIs used by a service and the runtime implementing each. Move one simple endpoint between implementations in a small proof of concept.

## Try it

Which behavior is specified, and which is vendor-specific?

**Further reading:** [Official framework documentation](https://jakarta.ee/learn/jakartaee-tutorial/current/intro/overview/overview.html). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Jakarta EE Specifications and Runtimes**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Jakarta EE Specifications and Runtimes** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
