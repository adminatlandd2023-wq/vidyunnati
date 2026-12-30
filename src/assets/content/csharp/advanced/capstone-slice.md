# Capstone: One Learning Hub Slice

**Outcome:** Sketch the request path and write one acceptance criterion for a successful completion and one for forbidden access.

## Core idea

A substantial capstone joins small proven pieces over several sessions. This five-minute lesson plans one vertical slice: a course endpoint, a typed client, a completion rule, and two tests. Decide where identity and authorization are checked before adding persistence. Keep each later build step small enough to verify. The full application project continues beyond this lesson.

```csharp
record CompletionCommand(string CourseId, string LessonId);
static bool Valid(CompletionCommand c) =>
    !string.IsNullOrWhiteSpace(c.CourseId) && !string.IsNullOrWhiteSpace(c.LessonId);
```

## Try it

Sketch the request path and write one acceptance criterion for a successful completion and one for forbidden access.

**Watch for:** Starting the full project before defining the first observable journey.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Capstone: One Learning Hub Slice**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Capstone: One Learning Hub Slice** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
