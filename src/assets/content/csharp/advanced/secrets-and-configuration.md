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
