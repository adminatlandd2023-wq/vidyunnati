# Share Logic with a Service

**Outcome:** Move reusable behavior out of a page component.

If two pages format a course label or load the same catalogue, put that capability in a service. Generate one with `ng generate service course` or create an injectable class yourself.

```typescript
@Injectable({ providedIn: 'root' })
export class CourseLabels {
  display(title: string): string { return title.trim(); }
}
```

Inject the service where needed with `inject(CourseLabels)`. Keep the service focused. A method with no shared value may be simpler as a local helper, so move logic when ownership and reuse justify it.

## Try it

Find a piece of logic duplicated in two components. Move it to one service and check that both components still behave the same.

**Remember:** Reuse is easier when the service has a clear purpose.

Source: [Angular services guide](https://angular.dev/guide/di/creating-injectable-service).
## Apply it

Build or inspect a smallest complete example of **Share Logic with a Service**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Share Logic with a Service** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
