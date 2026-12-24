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
