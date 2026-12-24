# Properties and Invariants

**Outcome:** Add a maximum lesson count and reject completion beyond it.

## Core idea

A property exposes a value through a controlled interface. A private setter or constructor can prevent invalid combinations from entering an object. An invariant is a condition that should remain true after every public operation. Put the rule near the state it protects; repeating checks in every caller invites disagreement and omissions.

```csharp
public sealed class LessonProgress
{
    public int Completed { get; private set; }
    public void Complete() => Completed++;
}
```

## Try it

Add a maximum lesson count and reject completion beyond it. Decide whether rejection should throw or return a result.

**Watch for:** Allowing a public setter to bypass the rule.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/programming-guide/classes-and-structs/properties). Reviewed 25 December 2026.
