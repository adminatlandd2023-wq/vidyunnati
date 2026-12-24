# Test the Real Boundary

**Outcome:** Write a test outline for a missing course and a valid course.

## Core idea

A unit test checks one rule; an integration test checks that multiple components cooperate, such as HTTP routing, serialization, and a real database or test host. Keep test data isolated and reset it between runs. Assert both the response and the stored effect. Run these tests in automation before a release.

```csharp
var response = await client.GetAsync("/courses/csharp");
Assert.Equal(HttpStatusCode.OK, response.StatusCode);
```

## Try it

Write a test outline for a missing course and a valid course. Name the state each test must clean up.

**Watch for:** Calling a mocked repository "integration" when no real boundary is crossed.

Source: [Microsoft Learn](https://learn.microsoft.com/aspnet/core/test/integration-tests). Reviewed 25 December 2026.
