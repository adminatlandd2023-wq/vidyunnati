# Convert User Input Safely

**Outcome:** Try `4`, `-2`, and `four`.

## Core idea

Console input is text, even when a person types digits. Parse only after checking the format. `TryParse` reports success without throwing for ordinary invalid input, which makes it suitable for a prompt. Validation still needs to check the allowed range after parsing: a valid integer might be negative when only positive counts make sense.

```csharp
string? raw = Console.ReadLine();
if (int.TryParse(raw, out int count) && count >= 0)
    Console.WriteLine($"Count: {count}");
```

## Try it

Try `4`, `-2`, and `four`. Decide which should be accepted and why.

**Watch for:** Using `int.Parse` for untrusted input without handling failure.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/api/system.int32.tryparse). Reviewed 25 December 2026.
