# Keep Secrets out of Source

**Outcome:** Classify an API base URL, a public client ID, and a service-account private key.

## Core idea

Configuration describes an environment; secrets grant access to it. A connection string with credentials belongs in a secret store or environment-specific secure configuration, not a committed JSON file. Do not log secret values. Rotate a leaked credential and audit its use. Public client identifiers have different handling from service credentials.

```csharp
string? endpoint = builder.Configuration["CourseApi:Endpoint"];
if (string.IsNullOrWhiteSpace(endpoint)) throw new InvalidOperationException();
```

## Try it

Classify an API base URL, a public client ID, and a service-account private key.

**Watch for:** Committing a secret because the repository is currently private.

Source: [Microsoft Learn](https://learn.microsoft.com/aspnet/core/security/app-secrets). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Keep Secrets out of Source**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Keep Secrets out of Source** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
