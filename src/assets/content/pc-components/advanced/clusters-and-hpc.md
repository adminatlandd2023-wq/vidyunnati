# Clusters and the Cost of Communication

**Outcome:** Explain why more computers do not always mean a proportional speedup.

A cluster connects multiple machines so a workload can divide work. This helps when tasks are independent or can exchange data efficiently. Shared work may be limited by network bandwidth, latency, synchronization, storage, or serial steps. High-performance computing systems balance compute, memory, networking, and software together.

## Apply the idea

For a cluster task, identify what each node owns and what it must send to others. Estimate the communication cost before adding machines. Reliability also matters: long jobs need checkpoints or another recovery strategy.

## Try it

Give an example of an embarrassingly parallel task and one that requires frequent node communication.

**Source:** [Further reading](https://www.ibm.com/think/topics/high-performance-computing). Reviewed 25 December 2026.
