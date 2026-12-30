# State Ownership and Boundaries

**Outcome:** Decide where a piece of state should live.

Keep short-lived interaction state in the component that owns the interaction. Share state through a service when several related components need it. Persist it only when users expect it after navigation or a restart. Separate server-owned records from browser-only preferences.

```typescript
@Injectable()
export class CourseSelectionStore {
  readonly selectedId = signal<string | null>(null);
  select(id: string): void { this.selectedId.set(id); }
}
```

Provide this store at the course route if each course view needs independent state. Use a root provider only when sharing the state across the whole application is intentional. A computed signal can derive the selected course from `selectedId` and the available list.

## Try it

List three pieces of state in your app. For each, identify its owner, lifetime, and source of truth. Move only one item to a shared service if two components truly need it.

**Remember:** State placement is a design decision, not a default to put everything in one global store.

Source: [Angular signals guide](https://angular.dev/guide/signals).
## Apply it

Build or inspect a smallest complete example of **State Ownership and Boundaries**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **State Ownership and Boundaries** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
