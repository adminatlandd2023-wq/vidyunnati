# HTTP Readiness

**Outcome:** Recognise a request, response, and failure.

The browser asks a server for data with an HTTP request. A response has a status code and often a JSON body. A `200` response can contain course data; a `404` can mean the course was not found. Network failures can happen before any response arrives.

```text
GET /api/courses/angular → 200 + course JSON
GET /api/courses/unknown → 404
```

Angular's HTTP client helps issue requests, but you still decide how the interface handles loading, empty results, and errors. Never assume a successful request contains the data you expected.

## Try it

Open your browser's Network panel, reload a page, and find one request. Record its URL, method, status, and response type. Do not copy private tokens into notes.

**Remember:** A UI needs a plan for the entire request lifecycle.

Source: [MDN HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview).
