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
