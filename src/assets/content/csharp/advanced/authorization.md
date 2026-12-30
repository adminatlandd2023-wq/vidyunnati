# Enforce Authorization on the Server

**Outcome:** Create an access table for learner, advisor, and admin actions.

## Core idea

Authentication tells you who is calling; authorization determines what that identity may do. Check roles and resource ownership on the server for every sensitive operation. A hidden button is only a presentation choice. Avoid inferring privilege from an email address or client-supplied role. Keep tests for denied access as well as allowed access.

```csharp
if (course.OwnerId != userId && !isAdmin)
    return Results.Forbid();
```

## Try it

Create an access table for learner, advisor, and admin actions. Test one forbidden row.

**Watch for:** Granting access because a request claims to be an admin.

Source: [Microsoft Learn](https://learn.microsoft.com/aspnet/core/security/authorization/introduction). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Enforce Authorization on the Server**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Enforce Authorization on the Server** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
