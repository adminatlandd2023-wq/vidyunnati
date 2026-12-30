# Focused Test Slices

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Spring test slices load the part of the application relevant to the test, such as web mapping or data access. They can be faster and clearer than a full context for every assertion. Know which beans are absent so failures are interpreted correctly.

## Apply the idea

Choose a web slice for validation and a data slice for an ORM mapping. Reserve a full integration test for the complete route.

## Try it

What is deliberately excluded from this test?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Focused Test Slices**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Focused Test Slices** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
