# Security Boundaries

**Outcome:** Place access checks where they can actually protect data.

Angular escapes template interpolation and sanitizes values in many DOM bindings. Avoid direct DOM injection and do not bypass sanitization for untrusted content. Review every use of `bypassSecurityTrust...` because it moves responsibility to your code.

A route guard can improve the user flow, but a visitor can inspect browser code and request public assets directly. For private records, check identity and permission on the server or in database security rules. An Admin button hidden in a template is a visual choice, not authorization.

## Try it

Trace one private request from button to backend. Write down where the server rejects an unauthorized user. Then open the page without signing in and confirm that a direct data request is also rejected.

**Remember:** Protect the data at its source, even when the UI is well guarded.

Source: [Angular security guide](https://angular.dev/best-practices/security).
