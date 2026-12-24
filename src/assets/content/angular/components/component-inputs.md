# Inputs and Outputs

**Outcome:** Pass information between a parent and a child component.

An input lets a parent provide data. An output lets a child report an event without deciding what the parent should do next.

```typescript
import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-course-card', template: '<button (click)="selected.emit()">{{ title() }}</button>' })
export class CourseCardComponent {
  title = input.required<string>();
  selected = output<void>();
}
```

The parent can use `<app-course-card [title]="course.title" (selected)="open(course)" />`. The child knows it was selected; the parent decides whether that means navigation, a dialog, or something else.

## Try it

Display two cards with different titles. Make a selection update a parent status message. Avoid making the card import the router merely to choose a destination.

**Remember:** Inputs flow down; events flow up.

Source: [Angular inputs](https://angular.dev/guide/components/inputs) and [outputs](https://angular.dev/guide/components/outputs).
