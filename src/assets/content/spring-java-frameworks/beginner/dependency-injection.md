# Dependency Injection and Beans

**Outcome:** Use this idea to make a better framework decision or implementation.

## Flow at a glance

```mermaid
flowchart LR
  A["Declare components"] --> B["Spring creates beans"]
  B --> C["Inject dependencies"]
  C --> D["Application service runs"]
```

## Core idea

A Spring bean is an object created and managed by the application context. Constructor injection makes required collaborators explicit and supports tests with replacements. A service should receive its repository rather than constructing a database connection itself.

## Apply the idea

Trace `Controller -> Service -> Repository` and note where each object is supplied. Avoid a service that quietly calls `new Repository()` inside a method.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
@Service
class BookService {
    private final BookRepository books;
    BookService(BookRepository books) { this.books = books; }
}
```

## Try it

Which dependency should be visible in the constructor?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Dependency Injection and Beans**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Dependency Injection and Beans** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
