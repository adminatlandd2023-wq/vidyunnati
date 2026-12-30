# Dependency Injection at the Boundary

**Outcome:** Write the dependency list for a course service.

## Flow at a glance

```mermaid
flowchart LR
  A["Register interface and service"] --> B["Container constructs service"]
  B --> C["Constructor receives dependency"]
  C --> D["Use and test through interface"]
```

## Core idea

Dependency injection supplies collaborators to a class instead of constructing them inside it. This keeps responsibilities visible and lets tests replace an external service. Register a lifetime that matches the object's state: a singleton should not accidentally capture request-specific data. Keep simple value objects as ordinary values; they do not need container registration.

```csharp
public sealed class CourseService(ICourseStore store)
{
    public Task<Course?> FindAsync(string id, CancellationToken ct)
        => store.FindAsync(id, ct);
}
```

## Try it

Write the dependency list for a course service. Remove anything that is only used for display formatting.

**Watch for:** Treating a DI container as a service locator inside domain methods.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/extensions/dependency-injection). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Dependency Injection at the Boundary**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Dependency Injection at the Boundary** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
