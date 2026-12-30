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
## Apply it

Build or inspect a smallest complete example of **Test an HTTP Service**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test an HTTP Service** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.


> **Example scope:** The code above is an illustrative fragment. Add the imports, standalone component/test declaration, providers, route context, and template shown in your project before running it; verify the exact Angular 22 API in the linked official guide.