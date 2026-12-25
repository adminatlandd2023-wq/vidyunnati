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
