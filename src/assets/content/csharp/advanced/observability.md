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
## Apply it

Build or inspect a smallest complete example of **Log Outcomes, Not Secrets**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Log Outcomes, Not Secrets** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
