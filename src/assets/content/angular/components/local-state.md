# Local State Lifetime

**Outcome:** Keep draft state for the right amount of time.

An open accordion can live in one component. A multi-step form draft may need a route-scoped service. A learner's completion history may need persistence beyond the browser session. Choose the storage location from the expected user experience.

Browser `localStorage` survives a restart on that device, but it does not synchronize between devices and can be cleared. Firestore or another backend can synchronize records, provided access rules protect them. Never store a private token merely because local storage is convenient.

## Try it

Classify accordion state, an unsent question, and completed lessons by owner and lifetime. Pick a storage method for each and explain what happens on refresh.

**Remember:** Persistence is a product decision as well as a coding technique.

Source: [Angular signals](https://angular.dev/guide/signals).
## Apply it

Build or inspect a smallest complete example of **Local State Lifetime**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Local State Lifetime** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
