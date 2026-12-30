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
## Apply it

Build or inspect a smallest complete example of **Convert User Input Safely**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Convert User Input Safely** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
