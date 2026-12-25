# Distributed Data Consistency

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

One database transaction cannot automatically cover several independent services. Sagas and outbox patterns make multi-step workflows explicit, with compensation or eventual consistency when necessary. They increase complexity and require monitoring.

## Apply the idea

Sketch order creation plus inventory reservation. Record what the system tells the user if inventory fails after the order is stored.

## Try it

Which state is authoritative during partial failure?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
