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
