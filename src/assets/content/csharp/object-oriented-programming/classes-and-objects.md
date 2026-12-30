# Classes and Objects

A class defines a type. It can combine data (properties and fields) with behaviour (methods). An object is an instance created from that class.

## Define a class

```csharp
public class CourseProgress
{
    public string CourseName { get; }
    public int CompletedLessons { get; private set; }

    public CourseProgress(string courseName)
    {
        CourseName = courseName;
    }

    public void MarkLessonComplete()
    {
        CompletedLessons++;
    }
}
```

The constructor establishes the course name. The private setter prevents outside code from directly changing the completed count, while the method provides a controlled operation.

## Create and use an object

```csharp
var progress = new CourseProgress("C# Foundations");
progress.MarkLessonComplete();

Console.WriteLine(progress.CompletedLessons); // 1
```

## Encapsulation

Encapsulation groups state and the operations that maintain it. Access modifiers such as `public`, `private`, and `protected` define where members can be accessed.

A useful class protects its invariants. For example, if a lesson count must never be negative, the class should make invalid state difficult to create.

## When to create a class

Create a class when a concept has identity, state, or behaviour that belongs together. Avoid creating classes solely to wrap a single value or to imitate a database table without a clear application need.

> [!IMPORTANT]
> Keep mutable state controlled. Public setters everywhere make it difficult to reason about how an object's state changes.
## Apply it

Build or inspect a smallest complete example of **Classes and Objects**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Classes and Objects** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
