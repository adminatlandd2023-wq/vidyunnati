# CPU, GPU and RAM

The processor, graphics card, and system memory work together, but they solve different problems. Understanding their roles is more useful than comparing headline numbers from unrelated product families.

## CPU: general-purpose processing

The central processing unit executes program instructions and coordinates work across the system. Core count, clock behaviour, cache, architecture, power limits, and the target application all influence performance.

## GPU: parallel graphics and compute

A graphics processing unit is designed for highly parallel work. It renders graphics and can accelerate other workloads when software is written to use the GPU. VRAM capacity and bandwidth matter for workloads that keep large datasets or graphics assets close to the processor.

## RAM: active working memory

System memory holds data and instructions that the CPU needs to access quickly. Capacity affects how many applications and datasets can remain in active use; speed and latency also influence performance, depending on the platform and workload.

| Component | Main question | Common bottleneck symptom |
| --- | --- | --- |
| CPU | Can it keep up with the application's processing work? | High CPU utilisation while other resources wait |
| GPU | Can it handle the graphics or parallel-compute workload? | High GPU utilisation or limited VRAM |
| RAM | Is enough active memory available? | Memory pressure, paging, or application slowdowns |

## Balance the system

A powerful GPU does not compensate for insufficient RAM in every workload. Likewise, more CPU cores do not automatically improve a task that uses only a few threads. Evaluate the software and the target experience first.

> [!TIP]
> Compare components using benchmarks from workloads similar to your own. A single synthetic score rarely describes every real application.
## Apply it

Build or inspect a smallest complete example of **CPU, GPU and RAM**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **CPU, GPU and RAM** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
