# Test a Route as a User Journey

**Outcome:** Verify that navigation renders the expected screen.

Router tests catch problems that component tests miss: wrong paths, missing parameters, guards, or an unexpected redirect. Configure a small route table with `provideRouter`, create a `RouterTestingHarness`, and navigate to a representative URL. Assert the visible page or URL, not the router's private internals.

For Learning Hub, check that `/courses/angular` renders the Angular overview and `/courses/unknown` shows a useful fallback. If a route is protected, test both signed-in and signed-out outcomes using a controlled auth facade. A guard should return a `UrlTree` for a redirect so navigation stays predictable.

## Try it

Write two route scenarios for your app: one valid course and one missing course. Include the expected screen and how a user can recover from the missing route.

**Remember:** Route tests should describe navigable behavior, not just the route array.

Source: [Angular routing test guide](https://angular.dev/guide/routing/testing). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Test a Route as a User Journey**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test a Route as a User Journey** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
