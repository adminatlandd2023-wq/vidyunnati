# Read and Write JSON

**Outcome:** Serialize a record, remove one field from the JSON, and decide how the reader should respond.

## Core idea

System.Text.Json converts objects to JSON and back. The shape on the wire is a contract that may outlive your current class design. Validate required values after deserialization, because incoming data can be missing or malformed. Avoid logging secrets or entire payloads while diagnosing failures.

```csharp
record CourseDto(string Id, string Title);
string json = JsonSerializer.Serialize(new CourseDto("csharp", "C#"));
```

## Try it

Serialize a record, remove one field from the JSON, and decide how the reader should respond.

**Watch for:** Assuming deserialized values automatically satisfy business rules.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/standard/serialization/system-text-json/overview). Reviewed 25 December 2026.
