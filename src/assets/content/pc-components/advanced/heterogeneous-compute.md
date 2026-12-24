# Heterogeneous Compute: Match the Processor to the Job

**Outcome:** Explain why one PC may use several kinds of processors.

A CPU, GPU, and specialized accelerator can cooperate on one application. The CPU handles control flow and general work; a GPU can process many similar operations; an accelerator may handle a narrow operation efficiently. Moving data between devices costs time and energy, so a theoretical compute advantage is not always a real application advantage.

## Apply the idea

Profile the complete workflow: input, transfer, compute, and output. Check whether your software supports the hardware and how much device memory it needs. An unsupported accelerator can sit idle while the CPU does all the work.

## Try it

Name a workload where data-transfer overhead might erase a small accelerator gain.

**Source:** [Further reading](https://www.nvidia.com/en-us/glossary/heterogeneous-computing/). Reviewed 25 December 2026.
