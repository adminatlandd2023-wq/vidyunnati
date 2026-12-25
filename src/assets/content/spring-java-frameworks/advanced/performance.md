# Performance From Measurements

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Profile end-to-end latency before tuning threads, ORM mappings, or cache sizes. Database query counts, connection pools, and payload size often dominate a Java service request. Load tests need representative data and a defined success threshold.

## Apply the idea

Capture a slow request trace. Check SQL count and remote wait before changing JVM flags.

## Try it

Which component consumes the time budget?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
