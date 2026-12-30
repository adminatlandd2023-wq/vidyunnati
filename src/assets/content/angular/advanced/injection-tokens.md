# Inject Configuration Through a Token

**Outcome:** Use an `InjectionToken` for a value that has no runtime class.

TypeScript interfaces disappear when code runs, so Angular cannot inject an interface by name. An `InjectionToken` gives configuration a stable runtime identity. It also lets tests replace configuration without changing source files.

```typescript
export interface ApiSettings { baseUrl: string; }
export const API_SETTINGS = new InjectionToken<ApiSettings>('api.settings');

export const appConfig: ApplicationConfig = {
  providers: [{ provide: API_SETTINGS, useValue: { baseUrl: '/api' } }]
};
```

A service can read `inject(API_SETTINGS).baseUrl`. Export the same token object from one module. Two tokens with the same text description are still different tokens.

## Try it

Replace a hardcoded API base URL in one service with a token. In a test, provide a different URL and verify that the service uses it.

**Remember:** Configuration is a dependency that can be supplied at the app, route, or component boundary.

Source: [Angular dependency providers](https://angular.dev/guide/di/dependency-injection-providers). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Inject Configuration Through a Token**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Inject Configuration Through a Token** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
