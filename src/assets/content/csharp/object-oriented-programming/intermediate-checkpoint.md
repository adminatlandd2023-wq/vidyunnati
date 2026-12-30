# Intermediate Checkpoint

**Outcome:** In five minutes, sketch the data path and write one validation test.

## Core idea

The intermediate stage connects models, collections, data exchange, and asynchronous operations. Keep one vertical path small: read a course, validate it, derive a summary, and test the result. Distinguish the transport model from the domain rule so an API shape change does not silently rewrite your core behavior.

```csharp
record CourseDto(string Id, string Title);
static bool IsValid(CourseDto dto) =>
    !string.IsNullOrWhiteSpace(dto.Id);
```

## Try it

In five minutes, sketch the data path and write one validation test. Note where cancellation and an HTTP error would be handled.

**Watch for:** Building several abstractions before a single valid path works.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/testing/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Intermediate Checkpoint**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Intermediate Checkpoint** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
