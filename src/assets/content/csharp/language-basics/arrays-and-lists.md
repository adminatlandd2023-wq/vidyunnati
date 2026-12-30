# Arrays and Lists

**Outcome:** Create a list, add one item, remove another, and confirm the resulting order.

## Core idea

An array has a fixed length. `List<T>` grows as items are added and offers useful operations such as Add and Remove. Both preserve order and allow indexed access. Choose based on whether the size changes during normal use, then avoid exposing a mutable list directly from a class if callers should not change it.

```csharp
List<string> courses = ["C#", "Angular"];
courses.Add("PC Building");
Console.WriteLine(courses.Count);
```

## Try it

Create a list, add one item, remove another, and confirm the resulting order.

**Watch for:** Confusing the count of items with the last valid index.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/api/system.collections.generic.list-1). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Arrays and Lists**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Arrays and Lists** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
