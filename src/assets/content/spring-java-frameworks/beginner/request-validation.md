# Validate Incoming Data

**Outcome:** Use this idea to make a better framework decision or implementation.

## Flow at a glance

```mermaid
flowchart TD
  A["Request body"] --> B["Bind and validate DTO"]
  B --> C{"Valid?"}
  C -->|Yes| D["Call service"]
  C -->|No| E["Return validation error"]
```

## Core idea

Validation checks an incoming request before it reaches business operations. Required fields, size limits, and allowed ranges should be explicit. Validation is distinct from authorization: a well-formed request can still be forbidden for the caller.

## Apply the idea

Define a create-book request with a nonblank title and positive page count. Test empty, negative, and valid values.

## Try it

What error should the client see for invalid input?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
