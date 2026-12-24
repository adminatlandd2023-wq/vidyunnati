# Route Parameters and Guards

**Outcome:** Read a course ID from the URL and understand guard limits.

A parameter makes one route serve many course pages:

```typescript
{ path: 'courses/:courseId', component: CoursePageComponent }
```

Inside the page, inject `ActivatedRoute` and observe `paramMap`. A route may be reused when only the ID changes, so reading a snapshot once may miss later navigation. Validate the ID and show a missing-course state if it does not exist.

A guard can redirect a visitor before showing a page, but browser code and downloaded assets remain inspectable. Protect private data with server-side authorization and database rules.

## Try it

Visit two different course IDs and then an unknown one. Check that the title updates without a full page reload, and that the unknown course has a clear fallback.

**Remember:** Route guards improve navigation; they are not a data security boundary.

Sources: [Route state](https://angular.dev/guide/routing/read-route-state) and [route guards](https://angular.dev/guide/routing/route-guards).
