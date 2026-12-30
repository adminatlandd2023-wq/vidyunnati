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
## Apply it

Build or inspect a smallest complete example of **Read and Write JSON**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Read and Write JSON** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
