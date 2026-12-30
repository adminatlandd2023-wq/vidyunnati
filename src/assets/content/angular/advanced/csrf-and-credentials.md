# Review Credentials and Cross-Site Requests

**Outcome:** Identify when a request needs CSRF protection.

Browsers attach cookies automatically to matching requests. If a server uses cookies to authorize a state-changing request, a malicious site may try to trigger that request. Angular's `HttpClient` can participate in XSRF protection with a token cookie and matching request header, but the server must issue and validate the token correctly.

Bearer tokens sent deliberately in an `Authorization` header have a different threat model. They still require safe storage, HTTPS, short-lived tokens, and server-side permission checks. Never copy a secret into an Angular environment file because frontend bundles are public.

## Try it

For one POST request, write down how the server identifies the caller. If it uses cookies, locate the server-side CSRF check. If it uses a bearer token, locate the permission check and the code that adds the header.

**Remember:** The server must verify the request's authority, regardless of how the UI initiates it.

Source: [Angular security guide](https://angular.dev/best-practices/security). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Review Credentials and Cross-Site Requests**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Review Credentials and Cross-Site Requests** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
