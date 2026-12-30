# Components and Templates

A component is the basic unit used to compose an Angular interface. It combines a TypeScript class, an HTML template, and optional styles. The class exposes data and behaviour; the template describes what the user sees.

## A small standalone component

Modern Angular applications can use standalone components directly, without declaring them in an NgModule.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-course-heading',
  standalone: true,
  template: `
    <section class="course-heading">
      <p class="eyebrow">Learning path</p>
      <h1>{{ title }}</h1>
    </section>
  `,
})
export class CourseHeadingComponent {
  title = 'Angular foundations';
}
```

## Data binding

Angular templates support interpolation, property binding, event binding, and two-way binding. Each form connects component state with the rendered interface in a different direction.

| Binding | Example | Purpose |
| --- | --- | --- |
| Interpolation | `{{ title }}` | Display a value as text |
| Property | `[disabled]="saving"` | Set an element property |
| Event | `(click)="save()"` | Respond to an event |
| Two-way | `[(ngModel)]="name"` | Keep a form value and property in sync |

## Template control flow

Angular's built-in control-flow syntax makes conditional and repeated content explicit.

```html
@if (courses.length > 0) {
  @for (course of courses; track course.id) {
    <app-course-card [course]="course" />
  }
} @else {
  <p>No courses are available yet.</p>
}
```

## Component design principles

Keep a component focused on one coherent responsibility. Move reusable data operations into services, keep templates readable, and pass information through well-defined inputs and outputs.

> [!IMPORTANT]
> A component should not become a dumping ground for unrelated application logic. Split it when the template, state, or responsibilities become difficult to understand.
## Apply it

Build or inspect a smallest complete example of **Components and Templates**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Components and Templates** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
