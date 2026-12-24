# Interfaces as Contracts

**Outcome:** Name two implementations of this contract and identify what must remain true for both.

## Core idea

An interface names behavior a consumer needs without choosing its implementation. This is helpful for replacing a network source with an in-memory implementation in a test. Keep interfaces small and driven by actual consumers. An interface for every class adds indirection without improving the design.

```csharp
public interface ICourseStore
{
    Task<Course?> FindAsync(string id, CancellationToken ct);
}
```

## Try it

Name two implementations of this contract and identify what must remain true for both.

**Watch for:** Exposing every internal implementation detail through a large interface.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/keywords/interface). Reviewed 25 December 2026.
