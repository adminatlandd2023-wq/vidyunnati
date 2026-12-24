# Records and Value Equality

**Outcome:** Compare two equivalent records and two separate class instances.

## Core idea

A record is useful for a value-shaped object whose members describe what it is. Records supply value equality by default, while ordinary classes generally use reference identity. A record is not automatically deeply immutable: a mutable list inside it can still change. Choose a class when long-lived identity and controlled behavior are central.

```csharp
public record CourseSummary(string Id, string Title);
var first = new CourseSummary("csharp", "C#");
Console.WriteLine(first == new CourseSummary("csharp", "C#"));
```

## Try it

Compare two equivalent records and two separate class instances. Explain the different results.

**Watch for:** Assuming every nested member of a record is immutable.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/record). Reviewed 25 December 2026.
