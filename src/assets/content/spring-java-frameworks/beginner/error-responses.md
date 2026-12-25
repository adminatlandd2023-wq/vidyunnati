# Consistent Error Responses

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

A client should receive a useful status and safe message, not a raw stack trace. Central exception handling can convert expected failures into a consistent response format. Unexpected failures still need server-side logging and investigation.

## Apply the idea

Compare invalid input, missing book, and database outage. Give each an appropriate status and safe public message.

## Try it

Which details are useful to the client, and which belong only in logs?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
