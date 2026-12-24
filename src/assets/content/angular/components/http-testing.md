# Test an HTTP Service

**Outcome:** Verify a request without depending on a live server.

Angular's HTTP testing tools capture requests made by `HttpClient`. A test can check the URL and method, provide a controlled response, then assert the service output. Supply `provideHttpClient()` before `provideHttpClientTesting()` in the test providers.

```typescript
const request = httpMock.expectOne('/api/courses');
expect(request.request.method).toBe('GET');
request.flush([{ id: 'angular', title: 'Angular' }]);
```

Finish with `httpMock.verify()` so an unexpected request does not go unnoticed. Also test a failure response and check that the service exposes a useful error state.

## Try it

Test a course-list service with one successful response and one `404`. State which behavior each test protects.

**Remember:** A controlled response makes a test repeatable.

Source: [Angular HTTP testing](https://angular.dev/guide/http/testing).
