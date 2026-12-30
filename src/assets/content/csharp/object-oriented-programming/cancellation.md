# Cooperate with Cancellation

**Outcome:** Add a token to a method chain and trace it from the UI action to the HTTP call.

## Core idea

CancellationToken lets a caller request that work stop. Pass the token through I/O methods and check it during long loops. Cancellation is cooperative, so a method must observe the token. Treat cancellation differently from an unexpected failure in user-facing messages and logs.

```csharp
static async Task<string> LoadAsync(HttpClient http, string url, CancellationToken ct)
    => await http.GetStringAsync(url, ct);
```

## Try it

Add a token to a method chain and trace it from the UI action to the HTTP call.

**Watch for:** Creating a token at the bottom of the chain instead of accepting the caller's token.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/standard/threading/cancellation-in-managed-threads). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Cooperate with Cancellation**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Cooperate with Cancellation** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
