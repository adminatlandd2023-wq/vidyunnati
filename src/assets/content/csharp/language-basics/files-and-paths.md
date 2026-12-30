# Read a Small File Safely

**Outcome:** Read a small text file and distinguish a missing file from an empty one.

## Core idea

`File.ReadAllTextAsync` is convenient when a file is small enough to fit in memory. A path is relative to the process working directory unless made absolute. Check where your app runs, pass cancellation from the caller, and handle an expected missing file at the boundary. Do not treat a user-supplied path as trusted: restrict which directories may be read. For a large file, use a stream instead of loading all bytes at once.

```csharp
string path = Path.Combine("data", "note.txt");
string note = await File.ReadAllTextAsync(path, ct);
```

## Try it

Create a short note file, read it, then rename it and observe the failure. Decide what message a learner should see.

**Watch for:** Assuming the working directory always equals the source folder.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/api/system.io.file.readalltextasync). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Read a Small File Safely**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Read a Small File Safely** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
