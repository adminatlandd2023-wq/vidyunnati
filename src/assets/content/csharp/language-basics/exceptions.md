# Handle Failure at the Right Boundary

**Outcome:** Decide whether a missing optional note and a corrupted required file deserve the same response.

## Flow at a glance

```mermaid
flowchart TD
  A["Run operation"] --> B{"Exception?"}
  B -->|No| C["Continue"]
  B -->|Yes| D["Matching catch handler"]
  D --> E["Finally cleanup when present"]
```

## Core idea

Exceptions report failures that normal return values cannot represent. Catch a specific exception where you can recover or add useful context. Let other errors travel to an application boundary that can log and report them. `finally` is for cleanup, but `using` is usually clearer for disposable resources. Avoid using exceptions to validate routine user input.

```csharp
try { string text = File.ReadAllText("note.txt"); }
catch (FileNotFoundException) { Console.WriteLine("No note yet."); }
```

## Try it

Decide whether a missing optional note and a corrupted required file deserve the same response.

**Watch for:** Catching `Exception` everywhere and hiding programming errors.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/exceptions/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Handle Failure at the Right Boundary**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Handle Failure at the Right Boundary** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
