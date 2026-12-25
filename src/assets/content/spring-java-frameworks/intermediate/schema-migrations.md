# Database Schema Migrations

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

An entity class is not a production migration plan. Versioned schema migrations make database changes repeatable across environments. Coordinate application code with migration order and a rollback strategy for incompatible changes.

## Apply the idea

Add a nullable column, backfill data, then make it required in a later step. Explain why one abrupt deploy could fail.

## Try it

Can an old app version still read the new schema?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
