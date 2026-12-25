# JPA Entity Basics

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

JPA maps Java objects to relational data. An entity has identity and a lifecycle managed by a persistence context. Database constraints remain important even when Java validation exists. Avoid exposing an entity directly as a public API contract.

## Apply the idea

Compare a `BookEntity` with an HTTP `BookResponse`. List fields that should not leave the server.

## Try it

Which rule belongs in the database as well as Java?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
