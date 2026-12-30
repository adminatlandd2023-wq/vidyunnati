# HTTP Error States

**Outcome:** Translate a failed request into a useful UI.

`HttpClient` sends errors through the Observable's error channel. A `404` may mean a requested course does not exist. A `401` may require sign-in. A network failure may invite a retry. Do not show the same generic message for every case if the user can act differently.

Keep technical details for diagnostics. In the UI, use a short explanation and a safe next action. A retry button should avoid submitting a duplicate mutation when the first result is uncertain.

## Try it

Write messages for a missing course, an expired session, and an unavailable network. Decide when to offer retry, navigation, or sign-in.

**Remember:** Error handling is part of the feature contract.

Source: [Angular HTTP request failures](https://angular.dev/guide/http/making-requests#handling-request-failure).
## Apply it

Build or inspect a smallest complete example of **HTTP Error States**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **HTTP Error States** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
