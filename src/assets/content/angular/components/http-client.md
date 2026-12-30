# Load Data with HttpClient

**Outcome:** Request typed data and plan for failure.

## Flow at a glance

```mermaid
flowchart LR
  A["Component requests data"] --> B["HttpClient Observable"]
  B --> C["HTTP response"]
  C --> D{"Result?"}
  D -->|Success| E["Show data or empty state"]
  D -->|Failure| F["Show error state"]
```

`HttpClient` returns an Observable. The generic type helps TypeScript, but it does not validate the server's response at runtime.

```typescript
readonly courses$ = this.http.get<Course[]>('/api/courses');
```

Provide the client once with `provideHttpClient()`. A component can display a loading state, data state, empty state, and error state. For a simple read in a template, `AsyncPipe` can subscribe and clean up for you. For a mutation, handle success and failure explicitly.

## Try it

Load a JSON file or test API. Unplug the network briefly or use a bad URL and confirm that the page shows a useful error instead of a blank area. Keep the user-facing message separate from technical details in logs.

**Remember:** A type argument describes what you expect; untrusted data still needs checking where correctness matters.

Source: [Angular HTTP client guide](https://angular.dev/guide/http).
## Apply it

Build or inspect a smallest complete example of **Load Data with HttpClient**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Load Data with HttpClient** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.


> **Example scope:** The code above is an illustrative fragment. Add the imports, standalone component/test declaration, providers, route context, and template shown in your project before running it; verify the exact Angular 22 API in the linked official guide.