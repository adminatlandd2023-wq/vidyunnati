# Reuse Logic with Generics

**Outcome:** Call the method with strings and integers, then decide how an empty list should be reported.

## Core idea

A generic type or method works across several types while preserving compile-time type information. `List<T>` is the familiar example. Type constraints express what operations are allowed on T. Start with concrete code and introduce a generic only when the same rule truly applies to different types.

```csharp
static T FirstOrThrow<T>(IReadOnlyList<T> items) =>
    items.Count > 0 ? items[0] : throw new InvalidOperationException();
```

## Try it

Call the method with strings and integers, then decide how an empty list should be reported.

**Watch for:** Replacing meaningful domain names with a maze of generic type parameters.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/types/generics). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Reuse Logic with Generics**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Reuse Logic with Generics** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
