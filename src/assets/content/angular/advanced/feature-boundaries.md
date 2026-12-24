# Draw Feature Boundaries

**Outcome:** Decide what belongs together in a feature.

Organize a growing Angular app around user tasks, such as `catalogue`, `checkout`, or `account`, rather than one app-wide directory for every component. A feature can contain its routes, screens, local services, models, and tests. Share a component only when more than one feature actually uses it.

Consider a Learning Hub. Course search and course cards belong with the catalogue. A lesson reader, completion control, and lesson navigation belong with lessons. The API client that both features use can live in a small shared data layer. This keeps changes to one user journey easier to review.

## Apply it

Sketch two feature folders. Write down one dependency each feature needs. If both features import each other's internals, move the shared contract to a neutral location or reconsider the boundary.

**Remember:** A feature boundary should reduce the number of files you must understand to change one behavior.

Source: [Angular style guide](https://angular.dev/style-guide). Reviewed 25 December 2026.
