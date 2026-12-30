# First Routes

**Outcome:** Connect URLs to page components.

## Flow at a glance

```mermaid
flowchart LR
  A["URL"] --> B["Router matches path"]
  B --> C["Selected component"]
  C --> D["Router outlet renders view"]
```

Routes describe which component appears for a URL. A router outlet marks where that page is rendered.

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
];
```

Provide the routes with `provideRouter(routes)` when bootstrapping the app. Put `<router-outlet />` in the shell component. For navigation, use `<a routerLink="/courses">Courses</a>` and import `RouterLink` in the component using it. This keeps navigation inside the Angular application.

## Try it

Add Home and Courses pages. Navigate using the link, then refresh the Courses URL. If refresh fails on your host, review that host's rewrite support or use hash-based routing for static hosting.

**Remember:** A route is a URL-to-view mapping, not a place to store application data.

Source: [Angular routing guide](https://angular.dev/guide/routing).
## Apply it

Build or inspect a smallest complete example of **First Routes**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **First Routes** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
