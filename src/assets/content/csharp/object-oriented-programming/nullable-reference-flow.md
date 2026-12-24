# Nullable Reference Flow

**Outcome:** Enable nullable analysis in a small project and remove one warning with a real check.

## Core idea

Nullable annotations describe which references may be absent. The compiler tracks checks along control-flow paths and warns when a value might be null. These are warnings, not runtime checks or proof that external JSON is valid. Validate data at boundaries, then pass known non-null values into core logic. Avoid the null-forgiving operator unless another verified invariant truly guarantees presence.

```csharp
string? title = FindTitle();
if (title is null) return;
Console.WriteLine(title.Length);
```

## Try it

Enable nullable analysis in a small project and remove one warning with a real check.

**Watch for:** Using `!` to silence a warning without proving the value exists.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/null-safety/). Reviewed 25 December 2026.
