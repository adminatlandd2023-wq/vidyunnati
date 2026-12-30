# Defense in Depth

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Secure a service at authentication, authorization, input, dependency, network, and secret boundaries. Method checks complement route checks when a use case can be reached through multiple entry points. Review actuator exposure and error messages.

## Apply the idea

Write a threat-focused review for an admin export endpoint: caller role, object access, rate limits, audit trail, and response fields.

## Try it

Can a user bypass the controller and reach the same operation?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-security/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Defense in Depth**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Defense in Depth** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
