# Calling Another Service

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

An outbound HTTP client needs timeouts, error translation, and observability. Treat the remote API as unreliable even when owned by your team. A controller should not scatter low-level client logic across every route.

## Apply the idea

Wrap a catalogue API call behind an interface. Test a normal response, timeout, and malformed body.

## Try it

When should a failure be retried?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Calling Another Service**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Calling Another Service** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
