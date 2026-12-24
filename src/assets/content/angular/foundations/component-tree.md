# Think in a Component Tree

**Outcome:** Divide a page into components with clear roles.

A Learning Hub page might contain a header, course list, and individual course cards. The page component owns the list. A card owns the markup for one course. The header owns navigation. This tree lets each part be changed and tested independently.

```text
App shell
└─ Course page
   ├─ Course filter
   └─ Course card × many
```

Avoid splitting every tag into a component. Create a child when it has a coherent responsibility, repeated use, or behavior worth isolating. Keep data ownership clear so two components do not both claim to be the source of truth.

## Try it

Sketch a dashboard as a tree of three to six components. For each, write one sentence describing its job.

**Remember:** A component tree is a way to assign responsibility.

Source: [Angular component guide](https://angular.dev/guide/components).
