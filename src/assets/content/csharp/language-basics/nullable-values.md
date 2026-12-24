# Represent Missing Values

**Outcome:** Model an optional review score.

## Core idea

A missing value is different from zero or an empty string. Nullable value types such as `int?` make absence explicit. Nullable reference annotations help the compiler warn about possible nulls, but the runtime can still receive bad data. Handle absence at the boundary and keep the rest of the method working with a known value.

```csharp
int? rating = null;
string label = rating is int value ? value.ToString() : "Not rated";
```

## Try it

Model an optional review score. Print a label for both a missing score and a score of zero.

**Watch for:** Using zero as a secret stand-in for "not provided."

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/null-safety/). Reviewed 25 December 2026.
