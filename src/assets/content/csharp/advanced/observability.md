# Log Outcomes, Not Secrets

**Outcome:** Choose one failure metric for course loading and one field you must never log.

## Core idea

Logs explain what happened, metrics show how often, and traces connect steps across services. Include a request or correlation ID, a useful operation name, and an outcome. Avoid storing message bodies, tokens, or personal details in routine logs. Set an alert threshold that maps to a user-visible failure, then test that the alert can actually be acted on.

```csharp
logger.LogInformation("Course lookup {CourseId} returned {Outcome}",
    courseId, found ? "found" : "missing");
```

## Try it

Choose one failure metric for course loading and one field you must never log.

**Watch for:** Logging whole request objects by default.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/diagnostics/observability-with-otel). Reviewed 25 December 2026.
