# Inheritance or Composition

**Outcome:** Model a shared notification action with both approaches and choose one.

## Core idea

Inheritance is useful when a derived type truly is a specialized form of a base type and must honor its contract. A virtual method permits an override. Composition gives an object a collaborator and is often easier to change without building a deep class hierarchy. Choose based on the relationship, not just a desire to reuse a few lines. Keep the base contract narrow so derived types cannot violate callers' expectations.

```csharp
public abstract class Notification
{
    public abstract string Format();
}
public sealed class EmailNotification : Notification
{
    public override string Format() => "Email sent";
}
```

## Try it

Model a shared notification action with inheritance and with an injected formatter. Explain which better fits two changing delivery channels.

**Watch for:** Making every similar object inherit from one oversized base class.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/tutorials/inheritance). Reviewed 25 December 2026.
