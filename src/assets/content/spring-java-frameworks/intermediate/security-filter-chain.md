# Spring Security Request Flow

**Outcome:** Use this idea to make a better framework decision or implementation.

## Flow at a glance

```mermaid
flowchart TD
  A["Incoming request"] --> B["Security filter chain"]
  B --> C["Establish identity"]
  C --> D{"Authorized for route?"}
  D -->|Yes| E["Controller"]
  D -->|No| F["Reject request"]
```

## Core idea

Spring Security evaluates requests through configured filters and authorization rules. A default setup is not a complete product policy. Identify which routes are public, authenticated, and role-restricted, then test those rules.

## Apply the idea

Draw the path of a request to an admin endpoint. Verify an anonymous user, an ordinary user, and an admin get different outcomes.

## Try it

Where must authorization be enforced?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-security/reference/). Reviewed 25 December 2026.
