# Test the First Endpoint

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A unit test checks service rules with fast collaborators; a web slice test checks HTTP mapping and validation; an integration test checks the assembled application. Choose the smallest test that can catch the failure you care about.

## Apply the idea

Write a service test for invalid page count, then an endpoint test for the status returned to a client.

## Try it

Would a passing service test prove the route is mapped correctly?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
