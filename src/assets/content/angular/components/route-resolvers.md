# Route Data Resolvers

**Outcome:** Decide when data should load before a route appears.

A resolver can fetch route data before Angular activates a page. This can simplify a page that requires a course record to render. It can also delay navigation, so use it when the data is essential rather than for every optional sidebar item.

```typescript
{ path: 'courses/:id', component: CoursePage, resolve: { course: courseResolver } }
```

Plan the missing-course and network-error behavior. A resolver should not become a substitute for server authorization. A route can be entered by typing its URL directly, so test that path as well as link navigation.

## Try it

Compare two designs for a course page: load inside the component or load with a resolver. Choose one and explain how each handles slow or missing data.

**Remember:** Resolvers shape navigation timing, not data ownership.

Source: [Angular route data resolvers](https://angular.dev/guide/routing/data-resolvers).
