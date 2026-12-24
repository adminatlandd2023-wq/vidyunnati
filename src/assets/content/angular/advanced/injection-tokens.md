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
