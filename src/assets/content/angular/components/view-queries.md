# View Queries

**Outcome:** Access a child or DOM element when a declarative binding is insufficient.

Most UI work belongs in a template binding or a child input. A view query is useful for a specific imperative interaction, such as focusing a search field after a panel opens.

```typescript
readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('search');

focusSearch(): void { this.searchInput()?.nativeElement.focus(); }
```

The template needs `#search` on the input. The query may be absent while conditional content is hidden, so use the optional result. Avoid using `nativeElement` to inject untrusted HTML or to replace Angular-managed rendering.

## Try it

Add a “Focus search” button to a page and focus a labelled search input. Hide the input conditionally and check that the method remains safe.

**Remember:** Reach into the view only for a clear imperative need.

Source: [Angular view queries](https://angular.dev/guide/components/queries).
