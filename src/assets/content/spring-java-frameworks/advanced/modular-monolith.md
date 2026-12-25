# Modular Monolith Before Microservices

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Clear internal modules can provide independent ownership without network complexity. Separate domains through interfaces and events, and check dependencies so one feature cannot reach into another feature's persistence. Split deployment only when evidence justifies it.

## Apply the idea

Draw boundaries for catalogue, checkout, and accounts. List cross-module calls and decide which must be synchronous.

## Try it

What benefit would separate deployment actually provide?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
