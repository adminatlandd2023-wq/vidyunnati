# Validate at the Trust Boundary

**Outcome:** List three invalid course IDs and decide whether to reject or normalize each one.

## Core idea

Treat external input as untrusted whether it comes from a browser, file, queue, or another service. Validate shape, length, allowed values, and business rules before use. Parsing success does not imply authorization. Return a clear error to the caller without disclosing internal details, and keep validation rules close to the boundary so they are consistently applied.

```csharp
if (string.IsNullOrWhiteSpace(id) || id.Length > 100)
    throw new ArgumentException("Invalid course ID.");
```

## Try it

List three invalid course IDs and decide whether to reject or normalize each one.

**Watch for:** Relying only on a user-interface form to validate server requests.

Source: [Microsoft Learn](https://learn.microsoft.com/aspnet/core/mvc/models/validation). Reviewed 25 December 2026.
