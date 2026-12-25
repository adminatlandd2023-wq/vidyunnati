# Caching Without Stale Truth

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Caching can reduce repeated expensive reads, but it introduces invalidation and freshness rules. Never cache sensitive responses without considering identity and authorization. Measure the original bottleneck before adding a cache.

## Apply the idea

Choose a slow public lookup and write down its cache key, lifetime, and invalidation event.

## Try it

When would the cached answer become wrong?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
