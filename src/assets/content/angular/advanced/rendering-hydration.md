# Server Rendering and Hydration

**Outcome:** Choose a rendering strategy for a page.

Client rendering builds the page in the browser. Server rendering can send useful HTML sooner and help crawlers discover public content. Hydration lets Angular attach interactivity to server-rendered HTML instead of rebuilding that page from scratch.

Code that runs during server rendering cannot assume `window`, `document`, or local storage exists. Put browser-only work behind a platform check or in a client-only path. Be careful with content that differs between server and browser, such as timestamps or random IDs, because mismatches can disrupt hydration.

## Try it

Identify one public page that could benefit from server rendering and one signed-in page that may remain client-rendered. Explain the choice using user needs, hosting, and operational cost.

**Remember:** Rendering strategy affects hosting architecture as well as page code.

Sources: [Angular SSR](https://angular.dev/guide/ssr) and [hydration](https://angular.dev/guide/hydration).
## Apply it

Build or inspect a smallest complete example of **Server Rendering and Hydration**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Server Rendering and Hydration** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
