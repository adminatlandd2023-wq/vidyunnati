# Dynamic Form Arrays

**Outcome:** Model a changing number of related form fields.

A `FormArray` holds controls in order. It fits an editor where a learner can add or remove several links or learning goals.

```typescript
readonly goals = new FormArray<FormControl<string>>([]);
addGoal(): void {
  this.goals.push(new FormControl('', { nonNullable: true }));
}
```

Render the array with `formArrayName` and an index-based control name. Give each input a distinct visible label. When removing an item, consider where keyboard focus should move so the user does not lose their place.

## Try it

Add two goals, remove the first, then submit the remaining values. Check that the array contains the expected order and no stale control.

**Remember:** Dynamic forms need both correct data structure and usable interaction.

Source: [Angular reactive forms](https://angular.dev/guide/forms/reactive-forms#creating-dynamic-forms).
