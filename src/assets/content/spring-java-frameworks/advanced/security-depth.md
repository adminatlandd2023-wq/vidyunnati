# Defense in Depth

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Secure a service at authentication, authorization, input, dependency, network, and secret boundaries. Method checks complement route checks when a use case can be reached through multiple entry points. Review actuator exposure and error messages.

## Apply the idea

Write a threat-focused review for an admin export endpoint: caller role, object access, rate limits, audit trail, and response fields.

## Try it

Can a user bypass the controller and reach the same operation?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-security/reference/). Reviewed 25 December 2026.
