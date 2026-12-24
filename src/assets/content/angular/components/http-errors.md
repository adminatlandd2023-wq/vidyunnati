# HTTP Error States

**Outcome:** Translate a failed request into a useful UI.

`HttpClient` sends errors through the Observable's error channel. A `404` may mean a requested course does not exist. A `401` may require sign-in. A network failure may invite a retry. Do not show the same generic message for every case if the user can act differently.

Keep technical details for diagnostics. In the UI, use a short explanation and a safe next action. A retry button should avoid submitting a duplicate mutation when the first result is uncertain.

## Try it

Write messages for a missing course, an expired session, and an unavailable network. Decide when to offer retry, navigation, or sign-in.

**Remember:** Error handling is part of the feature contract.

Source: [Angular HTTP request failures](https://angular.dev/guide/http/making-requests#handling-request-failure).
