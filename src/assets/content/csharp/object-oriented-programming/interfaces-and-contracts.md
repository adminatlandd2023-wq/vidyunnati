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
## Apply it

Build or inspect a smallest complete example of **Interfaces as Contracts**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Interfaces as Contracts** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
