# Review Credentials and Cross-Site Requests

**Outcome:** Identify when a request needs CSRF protection.

Browsers attach cookies automatically to matching requests. If a server uses cookies to authorize a state-changing request, a malicious site may try to trigger that request. Angular's `HttpClient` can participate in XSRF protection with a token cookie and matching request header, but the server must issue and validate the token correctly.

Bearer tokens sent deliberately in an `Authorization` header have a different threat model. They still require safe storage, HTTPS, short-lived tokens, and server-side permission checks. Never copy a secret into an Angular environment file because frontend bundles are public.

## Try it

For one POST request, write down how the server identifies the caller. If it uses cookies, locate the server-side CSRF check. If it uses a bearer token, locate the permission check and the code that adds the header.

**Remember:** The server must verify the request's authority, regardless of how the UI initiates it.

Source: [Angular security guide](https://angular.dev/best-practices/security). Reviewed 25 December 2026.
