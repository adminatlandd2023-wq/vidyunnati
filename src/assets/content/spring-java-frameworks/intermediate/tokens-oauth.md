# Tokens and OAuth 2.0

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A bearer token is evidence presented with a request; it must be validated for issuer, audience, expiry, and signature as appropriate. OAuth 2.0 and OpenID Connect solve different aspects of delegated access and identity. Avoid hand-rolled token parsing.

## Apply the idea

Trace a resource server receiving a token and deciding whether to accept it. Record which party issued it and which API it was intended for.

## Try it

What happens when the token is expired?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/index.html). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Tokens and OAuth 2.0**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Tokens and OAuth 2.0** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
