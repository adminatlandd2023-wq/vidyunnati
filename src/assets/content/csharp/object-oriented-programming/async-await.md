# Await Asynchronous Work

**Outcome:** Trace where control returns while the HTTP request is pending.

## Flow at a glance

```mermaid
flowchart LR
  A["Start async I/O"] --> B["Await Task"]
  B --> C["Caller can continue"]
  C --> D["I/O completes"]
  D --> E["Resume method or report error"]
```

## Core idea

An async method returns a Task or Task<T>. `await` pauses the method until the operation completes without blocking a thread for ordinary I/O. Propagate asynchronous work through the call chain instead of calling `.Result` in application code. Async does not make CPU-heavy work faster; it helps when waiting for external operations.

```csharp
static async Task<string> LoadAsync(HttpClient http, string url)
    => await http.GetStringAsync(url);
```

## Try it

Trace where control returns while the HTTP request is pending. Identify one failure that the caller must handle.

**Watch for:** Starting a Task and forgetting to await or observe it.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/asynchronous-programming/). Reviewed 25 December 2026.
