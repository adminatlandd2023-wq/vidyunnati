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
## Apply it

Build or inspect a smallest complete example of **Inputs and Outputs**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Inputs and Outputs** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
