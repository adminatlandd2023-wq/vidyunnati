# Messaging and Idempotency

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A message broker can decouple producers from consumers, but delivery may be repeated. Consumers should recognise duplicate work, and important state changes need a clear consistency plan with the database.

## Apply the idea

Give each order event a stable ID. Show how a consumer avoids creating two shipments when the broker redelivers it.

## Try it

What durable record proves the event was handled?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
