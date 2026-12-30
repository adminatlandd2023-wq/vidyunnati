# Your First REST Controller

**Outcome:** Use this idea to make a better framework decision or implementation.

## Flow at a glance

```mermaid
flowchart LR
  A["HTTP request"] --> B["Controller mapping"]
  B --> C["Service method"]
  C --> D["Response body and status"]
```

## Core idea

A REST controller maps HTTP requests to responses. The method and route describe an operation; the response body and status tell a caller what happened. Keep input parsing and HTTP details near the controller, and put reusable business rules in a service.

## Apply the idea

Create a read-only endpoint returning one book record. Call it with a browser or HTTP client, then try an unknown ID.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
@RestController
class BookController {
    @GetMapping("/books/{id}")
    BookResponse find(@PathVariable long id) {
        return service.find(id);
    }
}
```

## Try it

Which status should signal an absent resource?

**Further reading:** [Official framework documentation](https://spring.io/guides/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Your First REST Controller**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Your First REST Controller** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
