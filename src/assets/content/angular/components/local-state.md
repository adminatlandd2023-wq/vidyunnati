# Local State Lifetime

**Outcome:** Keep draft state for the right amount of time.

An open accordion can live in one component. A multi-step form draft may need a route-scoped service. A learner's completion history may need persistence beyond the browser session. Choose the storage location from the expected user experience.

Browser `localStorage` survives a restart on that device, but it does not synchronize between devices and can be cleared. Firestore or another backend can synchronize records, provided access rules protect them. Never store a private token merely because local storage is convenient.

## Try it

Classify accordion state, an unsent question, and completed lessons by owner and lifetime. Pick a storage method for each and explain what happens on refresh.

**Remember:** Persistence is a product decision as well as a coding technique.

Source: [Angular signals](https://angular.dev/guide/signals).
