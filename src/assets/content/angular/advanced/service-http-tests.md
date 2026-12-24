# Test an HTTP Service Without a Server

**Outcome:** Verify request shape and response handling deterministically.

Use Angular's HTTP testing provider to capture a request, assert its URL and method, then supply a controlled response. Keep the provider order clear: `provideHttpClient()` before `provideHttpClientTesting()`.

```typescript
TestBed.configureTestingModule({
  providers: [CourseApi, provideHttpClient(), provideHttpClientTesting()]
});
const api = TestBed.inject(CourseApi);
const http = TestBed.inject(HttpTestingController);
api.load('angular').subscribe(course => expect(course.id).toBe('angular'));
http.expectOne('/api/courses/angular').flush({ id: 'angular' });
http.verify();
```

Also test a rejected response. Verify the service reports a useful error and does not silently invent data. This test checks your service contract without relying on network timing or a live API.

## Try it

Add one success and one 404 case to a small API service. Decide whether 404 means `undefined` or an error, then make that behavior explicit.

**Remember:** An HTTP test should assert the request and the caller's result.

Source: [Angular HTTP testing guide](https://angular.dev/guide/http/testing). Reviewed 25 December 2026.
