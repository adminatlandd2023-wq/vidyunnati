# Enforce Access on the Server

**Outcome:** Distinguish navigation guards from data authorization.

A route guard can improve the user journey by sending a signed-out learner to Login. It cannot protect a server record by itself. A person can call an API directly, and static files remain retrievable if the host serves them publicly.

For a private course message, the server or database rule must check the caller's identity and conversation membership before returning the record. On writes, it must also check who may add a message and which fields may change. Keep role assignment in trusted server code; do not grant Admin because an email string matches a list in the browser.

## Try it

Draw the path from a browser request to one protected record. Mark the precise server or database check that rejects another learner's request. If you cannot point to it, the record is not protected.

**Remember:** Browser checks guide navigation; trusted checks control data access.

Sources: [Angular route guards](https://angular.dev/guide/routing/route-guards) and [Angular security guide](https://angular.dev/best-practices/security). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Enforce Access on the Server**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Enforce Access on the Server** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
