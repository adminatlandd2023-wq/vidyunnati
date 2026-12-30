# Choose a Rendering Strategy Per Route

**Outcome:** Choose client rendering, prerendering, or server rendering for a page.

Client-side rendering works well for authenticated, interactive screens whose content is private to a user. Prerendering produces HTML at build time, which suits public pages whose content changes only with a deployment. Server rendering creates HTML per request and can help a public page that needs fresh server data.

These choices affect hosting. A static host can serve client-rendered and prerendered output; request-time server rendering needs a server runtime. A Learning Hub might prerender a public course catalogue while keeping the private lesson dashboard client rendered. Validate direct route refreshes on the actual host.

## Try it

Classify a public landing page, a course description, and a personalized inbox. State the freshness requirement and hosting constraint for each.

**Remember:** Rendering is an operational decision as well as a performance decision.

Source: [Angular server and hybrid rendering](https://angular.dev/guide/ssr). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Choose a Rendering Strategy Per Route**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Choose a Rendering Strategy Per Route** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
