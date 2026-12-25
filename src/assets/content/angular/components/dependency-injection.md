# Services and Dependency Injection

**Outcome:** Share a focused capability without copying it between components.

## Flow at a glance

```mermaid
flowchart LR
  A["Register provider"] --> B["Injector resolves token"]
  B --> C["Service instance"]
  C --> D["Component uses service"]
```

A service is a class for reusable behavior, such as loading courses. Dependency injection supplies that class to consumers.

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private http = inject(HttpClient);
  list() { return this.http.get<Course[]>('/api/courses'); }
}
```

Provide `HttpClient` with `provideHttpClient()` in the app configuration. A component can then write `private courses = inject(CourseService)`. `providedIn: 'root'` gives the application one shared service instance. Some stateful features instead need a provider scoped to a route or component.

## Try it

Move a repeated course-label formatter into a service. Inject it into two components and compare the results.

**Remember:** Services describe capabilities and ownership, not a place to put every function.

Source: [Angular dependency injection guide](https://angular.dev/guide/di).
