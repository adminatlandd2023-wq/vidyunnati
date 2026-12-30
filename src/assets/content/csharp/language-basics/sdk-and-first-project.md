# Install the SDK and Create a Project

**Outcome:** Create the project, change the greeting, and run it twice.

## Flow at a glance

```mermaid
flowchart LR
  A["C# source"] --> B["dotnet build"]
  B --> C["Assembly"]
  C --> D[".NET runtime executes"]
```

## Core idea

Use the supported .NET 10 LTS SDK as the course baseline. The SDK includes the compiler and command-line tools. A project file records the target framework and dependencies; the `dotnet` command restores, builds, and runs it. C# 14 is the default language version for a .NET 10 target unless the project overrides it. Check your installed SDK with `dotnet --info` before copying examples from another version.

```powershell
dotnet new console -n LearningLab
cd LearningLab
dotnet run
```

## Try it

Create the project, change the greeting, and run it twice. Notice that the second run reuses the project instead of creating one.

**Watch for:** Installing only a runtime and expecting it to compile a project.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/tools/dotnet-new). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Install the SDK and Create a Project**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Install the SDK and Create a Project** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
