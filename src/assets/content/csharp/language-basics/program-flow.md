# Read a Console Program

**Outcome:** Trace which line runs first, then change the value without changing the greeting expression.

## Core idea

A top-level statement can make a small console app concise. Execution starts at the top of Program.cs and moves in order unless a branch, loop, exception, or asynchronous wait changes the flow. Separate input, computation, and output in your head even when they share one file. This separation becomes useful when you extract code into testable methods.

```csharp
string name = "Asha";
string greeting = $"Hello, {name}";
Console.WriteLine(greeting);
```

## Try it

Trace which line runs first, then change the value without changing the greeting expression.

**Watch for:** Assuming the compiler executes declarations in alphabetical order.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/program-structure). Reviewed 25 December 2026.
