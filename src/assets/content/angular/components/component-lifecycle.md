# Component Lifecycle

**Outcome:** Put setup and cleanup at the right stage.

## Flow at a glance

```mermaid
flowchart LR
  A["Create component"] --> B["Bind inputs"]
  B --> C["Check and render"]
  C --> D["Later updates"]
  D --> C
  C --> E["Destroy and clean up"]
```

Angular creates a component, checks its bindings, renders it, and eventually destroys it. Most state can be initialized directly in a field or constructor. Use lifecycle hooks when behavior depends on a particular stage, such as setup after inputs arrive or cleanup when the component leaves the page.

For browser observers and timers, pair setup with cleanup. Angular's `DestroyRef` can register teardown logic near the setup code. Avoid changing bound state during a check merely because a hook happens to run there; this can produce confusing change-detection errors.

## Try it

Add a timer to a practice component. Navigate away and confirm it stops. Explain what would happen if the timer kept running after the view was destroyed.

**Remember:** Every long-lived effect needs an owner and an end.

Source: [Angular lifecycle guide](https://angular.dev/guide/components/lifecycle).
## Apply it

Build or inspect a smallest complete example of **Component Lifecycle**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Component Lifecycle** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
