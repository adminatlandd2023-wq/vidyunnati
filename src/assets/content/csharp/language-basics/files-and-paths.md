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
