# Migrate an NgModule Feature Gradually

**Outcome:** Plan a small migration to standalone components.

Many existing Angular applications still use NgModules. A safe migration moves one route or feature at a time. Start by recording what the module declares, imports, exports, and provides. Convert a leaf component to `standalone: true`, move its template dependencies into the component's `imports`, and keep its route behavior unchanged.

Then move feature providers to the appropriate route or application scope. Compare behavior before and after, especially guards, interceptors, and service instance lifetimes. The Angular CLI provides a standalone migration schematic, but its output still needs review in the context of your app.

## Try it

Choose a small legacy feature. Write a migration checklist with one route, its component imports, its providers, and one smoke test. Defer a broad rewrite until that slice works.

**Remember:** Migration succeeds when behavior and ownership stay clear, not when every file changes at once.

Source: [Angular standalone migration guide](https://angular.dev/reference/migrations/standalone). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Migrate an NgModule Feature Gradually**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Migrate an NgModule Feature Gradually** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
