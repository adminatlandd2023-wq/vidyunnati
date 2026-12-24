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
