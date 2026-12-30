# Diagnose Hydration Mismatches

**Outcome:** Identify code that renders different HTML on server and browser.

Hydration reuses server-rendered DOM when the browser starts. It depends on both sides producing a compatible structure. Direct DOM mutation before hydration, random values in a template, or browser-only APIs used during server rendering can break that match.

For example, rendering `Math.random()` directly in a heading can produce one value on the server and another in the browser. Instead, compute a stable value from route data or initialize browser-only behavior after rendering. Keep structural template decisions based on data available to both environments.

## Try it

Inspect one SSR page for `window`, `document`, current time, and random values used during rendering. Decide which value can be made stable and which behavior should run only in the browser.

**Remember:** Hydration problems often begin where rendering depends on the environment.

Source: [Angular hydration guide](https://angular.dev/guide/hydration). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Diagnose Hydration Mismatches**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Diagnose Hydration Mismatches** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
