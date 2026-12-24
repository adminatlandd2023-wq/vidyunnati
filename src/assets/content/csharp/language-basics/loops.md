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
