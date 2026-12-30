# Lazy Loading Features

**Outcome:** Load a page when the user visits it.

A route can load a component on demand. This keeps less-used feature code out of the initial page download.

```typescript
{ path: 'reports', loadComponent: () =>
    import('./reports/reports.component').then(m => m.ReportsComponent) }
```

The reports file belongs to a separate chunk. This helps only when the feature is not imported eagerly elsewhere. Keep its providers and optional integrations inside the feature where practical. A failed optional feature should show a local error rather than preventing the main application from starting.

## Try it

Make a seldom-used page lazy. Open browser network tools and compare the first load with the moment you navigate to it. Confirm the route still works after a direct refresh on your host.

**Remember:** Splitting code is useful when it improves the user's actual loading path.

Source: [Angular route loading strategies](https://angular.dev/guide/routing/route-loading-strategies).
## Apply it

Build or inspect a smallest complete example of **Lazy Loading Features**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Lazy Loading Features** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.


> **Example scope:** The code above is an illustrative fragment. Add the imports, standalone component/test declaration, providers, route context, and template shown in your project before running it; verify the exact Angular 22 API in the linked official guide.