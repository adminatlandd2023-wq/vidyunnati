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
## Apply it

Build or inspect a smallest complete example of **Test an HTTP Service Without a Server**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test an HTTP Service Without a Server** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
