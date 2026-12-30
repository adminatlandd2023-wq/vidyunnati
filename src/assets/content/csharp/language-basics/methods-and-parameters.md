# Extract a Method

**Outcome:** Call the method for 0/0, 1/4, and 4/4.

## Core idea

A method gives a meaningful name to a repeatable operation. Parameters are inputs and the return value is the result. Keep a calculation separate from printing so you can test it without capturing console output. Prefer names that say what the method does, and avoid a method that changes hidden state without its name making that clear.

```csharp
static double CompletionRate(int done, int total) =>
    total == 0 ? 0 : (double)done / total;
```

## Try it

Call the method for 0/0, 1/4, and 4/4. State the chosen rule for an empty course.

**Watch for:** Dividing by zero when no lessons exist.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/programming-guide/classes-and-structs/methods). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Extract a Method**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Extract a Method** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
