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
## Apply it

Build or inspect a smallest complete example of **HTTP Readiness**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **HTTP Readiness** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
