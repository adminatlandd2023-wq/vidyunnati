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
## Apply it

Build or inspect a smallest complete example of **Services and Dependency Injection**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Services and Dependency Injection** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
