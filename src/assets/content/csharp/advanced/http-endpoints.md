# Expose a Small HTTP Endpoint

**Outcome:** Define a read endpoint and specify its success and missing-resource responses.

## Flow at a glance

```mermaid
flowchart LR
  A["HTTP request"] --> B["Match route"]
  B --> C["Validate and authorize"]
  C --> D["Call service"]
  D --> E["Map result to HTTP response"]
```

## Core idea

An ASP.NET Core Minimal API maps a route and HTTP method to a handler. Keep the handler thin: validate input, authorize the caller, call a service, and map the result to an HTTP response. A missing resource is different from a server failure. Return a stable response shape, and test the published route with a real HTTP client. Business rules should stay outside the route handler.

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapGet("/courses/{id}", (string id) =>
    id == "csharp" ? Results.Ok(new { id }) : Results.NotFound());
app.Run();
```

## Try it

Define a read endpoint and specify its success and missing-resource responses. Add one input rule before calling a store.

**Watch for:** Returning an internal exception message in a public response.

Source: [Microsoft Learn](https://learn.microsoft.com/aspnet/core/fundamentals/apis). Reviewed 25 December 2026.
