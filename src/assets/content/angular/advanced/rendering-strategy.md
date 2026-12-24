# Choose a Rendering Strategy Per Route

**Outcome:** Choose client rendering, prerendering, or server rendering for a page.

Client-side rendering works well for authenticated, interactive screens whose content is private to a user. Prerendering produces HTML at build time, which suits public pages whose content changes only with a deployment. Server rendering creates HTML per request and can help a public page that needs fresh server data.

These choices affect hosting. A static host can serve client-rendered and prerendered output; request-time server rendering needs a server runtime. A Learning Hub might prerender a public course catalogue while keeping the private lesson dashboard client rendered. Validate direct route refreshes on the actual host.

## Try it

Classify a public landing page, a course description, and a personalized inbox. State the freshness requirement and hosting constraint for each.

**Remember:** Rendering is an operational decision as well as a performance decision.

Source: [Angular server and hybrid rendering](https://angular.dev/guide/ssr). Reviewed 25 December 2026.
