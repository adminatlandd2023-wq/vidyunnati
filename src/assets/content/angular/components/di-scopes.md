# Dependency Injection Scopes

**Outcome:** Choose whether a service instance is shared or feature-specific.

`providedIn: 'root'` gives a service an application-wide lifetime. A provider on a component or route creates an instance for that part of the UI. This matters when a service holds mutable state.

For example, two course editor tabs may need separate unsaved drafts. A route-scoped draft service keeps one tab's changes out of the other. A stateless API client may be suitable at root scope.

## Try it

Write down where a `DraftService` should be provided if two editors can be open in different routed views. Then compare with an app-wide `ThemeService`. Explain which data each instance owns.

**Remember:** Provider scope determines state lifetime and sharing.

Source: [Angular injection hierarchy](https://angular.dev/guide/di/hierarchical-dependency-injection).
## Apply it

Build or inspect a smallest complete example of **Dependency Injection Scopes**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Dependency Injection Scopes** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
