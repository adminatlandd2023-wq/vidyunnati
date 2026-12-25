# Application Structure

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

The main application class is a starting point for component scanning and Boot configuration. Group code by feature or clear layer so controllers, services, and data access have understandable boundaries. Keep the main class near the package root of the components it should find.

## Apply the idea

Create a `books` feature with controller, service, and repository contracts. Sketch which direction dependencies should flow.

## Try it

What becomes hard to test if a controller contains database rules?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
