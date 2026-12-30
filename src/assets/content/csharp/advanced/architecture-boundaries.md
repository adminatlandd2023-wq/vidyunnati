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
## Apply it

Build or inspect a smallest complete example of **Draw Application Boundaries**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Draw Application Boundaries** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
