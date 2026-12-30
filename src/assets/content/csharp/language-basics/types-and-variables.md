# Types and Variables

C# is a statically typed language. A variable has a type that determines which values it can hold and which operations are valid. The compiler checks many type-related mistakes before a program runs.

## Declaring values

Use `var` when the type is clear from the expression. The compiler still assigns a concrete static type; `var` does not turn the variable into a dynamically typed value.

```csharp
string learnerName = "Kshitiz";
int completedLessons = 4;
bool hasAccess = true;
var courseTitle = "C# Foundations";
```

## Common built-in types

| Type | Example | Typical use |
| --- | --- | --- |
| `int` | `42` | Whole numbers |
| `decimal` | `199.95m` | Decimal arithmetic where base-10 precision matters, such as money |
| `double` | `3.14159` | Floating-point scientific and general numeric calculations |
| `bool` | `true` | Logical state |
| `char` | `'V'` | A single UTF-16 code unit |
| `string` | `"Vidyunnati"` | Text |

## Value and reference types

Value types hold their data directly. Examples include numeric types, `bool`, `char`, and structs. Reference-type variables hold a reference to an object; classes, arrays, and strings are reference types.

The distinction matters when values are copied, passed to methods, compared, or stored. It is not simply a distinction between small and large data.

## Nullable values

A nullable value type can represent either a value or `null`.

```csharp
int? rating = null;
rating = 5;

if (rating is int score)
{
    Console.WriteLine($"Rating: {score}");
}
```

> [!TIP]
> Prefer explicit types when they improve clarity. Use `var` when the right-hand side makes the type obvious.

## Practice

Declare a course title, a lesson count, and a Boolean indicating whether a learner has completed the course. Print all three values using string interpolation.
## Apply it

Build or inspect a smallest complete example of **Types and Variables**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Types and Variables** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
