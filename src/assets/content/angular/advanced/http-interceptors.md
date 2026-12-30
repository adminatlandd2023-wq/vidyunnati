# HTTP Interceptors

**Outcome:** Apply one cross-cutting HTTP rule in a predictable place.

An interceptor can add a header, measure requests, or translate a common error. Prefer a functional interceptor and register it with `provideHttpClient(withInterceptors([...]))`.

```typescript
export const requestIdInterceptor: HttpInterceptorFn = (request, next) => {
  const tagged = request.clone({ setHeaders: { 'X-Request-ID': crypto.randomUUID() } });
  return next(tagged);
};
```

Requests are immutable, so `clone` creates the adjusted request. Avoid sending authentication credentials to unrelated hosts. Keep a retry policy narrow: repeating a payment or other non-idempotent operation can cause duplicate effects.

## Try it

Add a harmless request ID to a test API call. Inspect the request headers and check that the response still reaches the component.

**Remember:** An interceptor should solve a shared concern without hiding important behavior from callers.

Source: [Angular interceptor guide](https://angular.dev/guide/http/interceptors).
## Apply it

Build or inspect a smallest complete example of **HTTP Interceptors**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **HTTP Interceptors** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
