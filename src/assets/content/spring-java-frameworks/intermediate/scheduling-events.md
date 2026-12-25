# Scheduling and Application Events

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A scheduled task runs without an incoming HTTP request. Application events can decouple local reactions, but they are not a durable message queue by themselves. Make work idempotent when retries or restarts can occur.

## Apply the idea

Design a daily reminder job that can run twice safely. Distinguish in-process event listeners from a persistent broker.

## Try it

What happens if the process stops halfway through?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
