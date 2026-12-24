# Use Span for Measured Hot Paths

**Outcome:** Parse two delimited values with a string version and a span version.

## Core idea

Span<T> views contiguous memory without making a copy. It is useful for parsing or slicing in hot paths, but its lifetime restrictions are intentional. Start with clear strings and arrays, then introduce spans only when profiling shows allocation is important. Check readability and correctness against the simpler implementation.

```csharp
ReadOnlySpan<char> text = "C#|Advanced".AsSpan();
int separator = text.IndexOf('|');
ReadOnlySpan<char> title = text[..separator];
```

## Try it

Parse two delimited values with a string version and a span version. Compare allocations only after both are correct.

**Watch for:** Adding spans to ordinary business logic without a measured benefit.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/standard/memory-and-spans/). Reviewed 25 December 2026.
