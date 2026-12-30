# Dispose Owned Resources

**Outcome:** Open a file stream and show where it is disposed after success or failure.

## Core idea

The garbage collector frees managed memory but does not promise prompt release of file handles, sockets, or similar resources. `using` disposes an `IDisposable` object when scope ends, even after an exception. `await using` handles an `IAsyncDisposable`. Dispose what your code owns; do not dispose a shared client injected and managed elsewhere. Keep resource scope as short as the operation allows.

```csharp
using FileStream stream = File.OpenRead("data/note.txt");
Console.WriteLine(stream.Length);
```

## Try it

Open a file stream and show where it is disposed after success or failure. Compare a `using` block with a declaration.

**Watch for:** Returning a disposed stream to a caller.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/statements/using). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Dispose Owned Resources**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Dispose Owned Resources** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
