# TypeScript Readiness

**Outcome:** Describe a data shape before using it in a component.

Angular component classes are TypeScript. A type describes what a value should contain and helps the editor catch mistakes before the app runs.

```typescript
interface Course { id: string; title: string; }
const course: Course = { id: 'angular', title: 'Angular' };
```

Types disappear from the JavaScript delivered to the browser. They do not validate a network response at runtime. Use `unknown` for values whose shape has not been checked, and avoid `any` when a clearer type is possible.

## Try it

Add a `description` field to `Course`, then update the object. Notice the error TypeScript gives before the object is complete.

**Remember:** Types help express a contract; runtime checks protect external data.

Source: [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).
