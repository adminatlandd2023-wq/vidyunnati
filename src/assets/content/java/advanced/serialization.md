# Serialization and Data Contracts

**Outcome:** Explain and use serialization and data contracts in a small Java program.

## Core idea

External data formats need explicit contracts and validation. Do not trust a JSON field merely because it has the expected name; types and ranges can still be wrong. Avoid Java native deserialization of untrusted data.

## Apply the idea

Design a small versioned request record and reject missing or out-of-range values before business logic.

## Try it

How will an older client react to a new optional field?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
