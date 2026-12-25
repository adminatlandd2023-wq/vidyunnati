# Tokens and OAuth 2.0

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A bearer token is evidence presented with a request; it must be validated for issuer, audience, expiry, and signature as appropriate. OAuth 2.0 and OpenID Connect solve different aspects of delegated access and identity. Avoid hand-rolled token parsing.

## Apply the idea

Trace a resource server receiving a token and deciding whether to accept it. Record which party issued it and which API it was intended for.

## Try it

What happens when the token is expired?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/index.html). Reviewed 25 December 2026.
