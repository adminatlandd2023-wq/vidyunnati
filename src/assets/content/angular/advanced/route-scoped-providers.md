# Scope Services to a Route

**Outcome:** Choose whether a service should live for one route or the whole app.

A root-provided service is shared across the application. A route `providers` array creates an injector for that route and its children. Use route scope when state should be reset after leaving a feature or when two instances of a feature should remain independent.

```typescript
export const routes: Routes = [
  {
    path: 'courses/:id',
    providers: [CourseDraftStore],
    loadComponent: () => import('./course.page').then(m => m.CoursePage)
  }
];
```

Here, `CourseDraftStore` holds temporary editing state. A user who leaves and later returns gets a fresh store. A shared authentication service has a different lifetime and belongs above this route.

## Try it

Classify a course draft, signed-in identity, and open menu as route, application, or component state. Explain when each should reset.

**Remember:** Provider placement determines instance lifetime and sharing.

Source: [Angular route documentation](https://angular.dev/guide/routing/define-routes). Reviewed 25 December 2026.
