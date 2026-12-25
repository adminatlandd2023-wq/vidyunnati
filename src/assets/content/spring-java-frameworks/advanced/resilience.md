# Timeouts, Retries and Circuit Breakers

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A timeout limits waiting; a retry may help transient faults but can multiply load and duplicate writes. Circuit breaking can protect a struggling dependency. Bound every retry and make operations idempotent when repetition is possible.

## Apply the idea

For a payment call, define timeout, retry eligibility, and an idempotency key. Explain why a blind retry on an unknown outcome is dangerous.

## Try it

What evidence says retry is safe?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
