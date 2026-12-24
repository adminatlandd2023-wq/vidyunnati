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
