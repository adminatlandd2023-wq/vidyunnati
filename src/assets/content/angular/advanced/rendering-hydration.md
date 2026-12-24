# Server Rendering and Hydration

**Outcome:** Choose a rendering strategy for a page.

Client rendering builds the page in the browser. Server rendering can send useful HTML sooner and help crawlers discover public content. Hydration lets Angular attach interactivity to server-rendered HTML instead of rebuilding that page from scratch.

Code that runs during server rendering cannot assume `window`, `document`, or local storage exists. Put browser-only work behind a platform check or in a client-only path. Be careful with content that differs between server and browser, such as timestamps or random IDs, because mismatches can disrupt hydration.

## Try it

Identify one public page that could benefit from server rendering and one signed-in page that may remain client-rendered. Explain the choice using user needs, hosting, and operational cost.

**Remember:** Rendering strategy affects hosting architecture as well as page code.

Sources: [Angular SSR](https://angular.dev/guide/ssr) and [hydration](https://angular.dev/guide/hydration).
