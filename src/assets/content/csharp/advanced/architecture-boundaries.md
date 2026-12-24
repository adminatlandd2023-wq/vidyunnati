# Draw Application Boundaries

**Outcome:** Draw the path from an HTTP request to a completion rule and back.

## Core idea

A maintainable application separates domain rules from transport and storage concerns. A course-completion rule should not depend on HTTP status codes or a database model. Map data as it crosses a boundary and keep the mapping small. This adds code but localizes change when an API or persistence technology changes. Begin with one vertical flow before introducing multiple projects.

```csharp
public sealed record CompletionResult(bool IsComplete);
static CompletionResult Evaluate(int done, int total)
    => new(total > 0 && done >= total);
```

## Try it

Draw the path from an HTTP request to a completion rule and back. Mark which layer owns validation.

**Watch for:** Letting a database entity become the public API contract.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/). Reviewed 25 December 2026.
