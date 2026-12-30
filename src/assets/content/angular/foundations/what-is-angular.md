# What Angular Is

Angular is a web application framework for building structured, interactive user experiences. It provides a component model, dependency injection, routing, forms, HTTP utilities, and a cohesive set of development tools.

## Why use a framework?

A small page can be written with plain HTML, CSS, and JavaScript. As an application grows, however, the interface becomes a network of related views and state. A framework gives that complexity a predictable structure.

Angular encourages developers to divide the interface into components, keep shared behaviour in services, and describe navigation with routes. The Angular CLI also gives the project a repeatable build and test workflow.

## The application at a glance

```mermaid
flowchart TD
  A[Browser] --> B[Angular application]
  B --> C[Router]
  C --> D[Page component]
  D --> E[Reusable components]
  D --> F[Services]
  F --> G[HTTP or local data]
```

The diagram is intentionally simplified. A component can use several services, and services can work with other services. The important idea is separation of responsibility.

## Core building blocks

| Building block | Responsibility |
| --- | --- |
| Component | Owns a piece of the user interface and its behaviour |
| Template | Describes the component's rendered structure |
| Service | Holds reusable logic or shared data access |
| Dependency injection | Supplies a class with the dependencies it needs |
| Router | Maps a URL to a view |

## How to approach this course

Start by understanding the component model. Then learn how Angular handles data, user interaction, navigation, and forms. Later modules can introduce testing, performance, and application architecture.

> [!TIP]
> Learn the purpose of each building block before memorising syntax. It makes unfamiliar Angular code easier to read.

## A useful first step

Create a small application with a header, a page component, and one reusable card. Keep the component responsibilities narrow and give the project a clear folder structure from the beginning.

> [!NOTE]
> The examples in this course target Angular 22 and standalone components. Angular APIs evolve; before shipping, verify the exact API and migration guidance against the current supported Angular release and its official documentation.
## Apply it

Build or inspect a smallest complete example of **What Angular Is**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **What Angular Is** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
