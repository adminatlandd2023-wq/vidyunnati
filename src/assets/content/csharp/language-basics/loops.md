# Repeat Work with Loops

**Outcome:** Print each name with its position using a `for` loop.

## Core idea

A `foreach` loop reads each item in a collection. A `for` loop is useful when an index matters, while `while` repeats until a condition changes. Choose a loop whose stopping rule is obvious. Avoid modifying a collection inside `foreach`; collect changes and apply them afterward.

```csharp
string[] names = ["Ada", "Mira"];
foreach (string name in names) Console.WriteLine(name);
```

## Try it

Print each name with its position using a `for` loop. Check the final index before running.

**Watch for:** Using `<= names.Length` and stepping past the last element.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/statements/iteration-statements). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Repeat Work with Loops**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Repeat Work with Loops** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
