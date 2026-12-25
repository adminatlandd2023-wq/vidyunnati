# Focused Test Slices

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Spring test slices load the part of the application relevant to the test, such as web mapping or data access. They can be faster and clearer than a full context for every assertion. Know which beans are absent so failures are interpreted correctly.

## Apply the idea

Choose a web slice for validation and a data slice for an ORM mapping. Reserve a full integration test for the complete route.

## Try it

What is deliberately excluded from this test?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
