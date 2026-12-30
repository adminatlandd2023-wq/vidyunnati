# Test the First Endpoint

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A unit test checks service rules with fast collaborators; a web slice test checks HTTP mapping and validation; an integration test checks the assembled application. Choose the smallest test that can catch the failure you care about.

## Apply the idea

Write a service test for invalid page count, then an endpoint test for the status returned to a client.

## Try it

Would a passing service test prove the route is mapped correctly?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Test the First Endpoint**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test the First Endpoint** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
