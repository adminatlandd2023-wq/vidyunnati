# Call an HTTP API Safely

**Outcome:** Identify the behavior for 200, 404, and timeout.

## Core idea

HttpClient sends requests and receives responses. Check status codes, apply cancellation, and define how timeouts or temporary failures affect the caller. Reuse a managed client rather than creating and disposing one for every request in a busy application. Treat response content as untrusted and parse it carefully.

```csharp
using var response = await http.GetAsync(uri, ct);
response.EnsureSuccessStatusCode();
string body = await response.Content.ReadAsStringAsync(ct);
```

## Try it

Identify the behavior for 200, 404, and timeout. Which one should be retried?

**Watch for:** Retrying every error indefinitely, including a permanent bad request.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/fundamentals/networking/http/httpclient). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Call an HTTP API Safely**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Call an HTTP API Safely** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
