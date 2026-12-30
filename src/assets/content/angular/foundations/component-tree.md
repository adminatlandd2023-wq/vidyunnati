# Think in a Component Tree

**Outcome:** Divide a page into components with clear roles.

## Flow at a glance

```mermaid
flowchart TD
  A["App shell"] --> B["Course page"]
  B --> C["Course filter"]
  B --> D["Course card"]
  D --> E["One card per course"]
```

A Learning Hub page might contain a header, course list, and individual course cards. The page component owns the list. A card owns the markup for one course. The header owns navigation. This tree lets each part be changed and tested independently.

Avoid splitting every tag into a component. Create a child when it has a coherent responsibility, repeated use, or behavior worth isolating. Keep data ownership clear so two components do not both claim to be the source of truth.

## Try it

Sketch a dashboard as a tree of three to six components. For each, write one sentence describing its job.

**Remember:** A component tree is a way to assign responsibility.

Source: [Angular component guide](https://angular.dev/guide/components).
## Apply it

Build or inspect a smallest complete example of **Think in a Component Tree**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Think in a Component Tree** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
