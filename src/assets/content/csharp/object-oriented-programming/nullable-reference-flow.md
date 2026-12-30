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
## Apply it

Build or inspect a smallest complete example of **Nullable Reference Flow**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Nullable Reference Flow** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
