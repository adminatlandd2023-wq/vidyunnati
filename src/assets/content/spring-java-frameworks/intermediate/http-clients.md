# Calling Another Service

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

An outbound HTTP client needs timeouts, error translation, and observability. Treat the remote API as unreliable even when owned by your team. A controller should not scatter low-level client logic across every route.

## Apply the idea

Wrap a catalogue API call behind an interface. Test a normal response, timeout, and malformed body.

## Try it

When should a failure be retried?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
