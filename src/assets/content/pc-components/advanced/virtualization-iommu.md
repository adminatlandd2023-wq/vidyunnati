# Virtual Machines and I/O Isolation

**Outcome:** Describe how one host can run multiple isolated operating systems.

A hypervisor shares CPU, memory, and devices among virtual machines. Hardware virtualization features help guest operating systems run efficiently. An IOMMU can map device memory access for isolation and device assignment, but support depends on the processor, board, firmware, and hypervisor.

## Apply the idea

Virtualization does not create free capacity. Reserve RAM and storage for the host, and expect overhead. Passing a GPU or network card through to a guest can add complexity because the device may need dedicated resources and correct isolation grouping.

## Try it

Explain why assigning all physical RAM to guests can make the host unstable.

**Source:** [Further reading](https://www.intel.com/content/www/us/en/support/articles/000005486/processors.html). Reviewed 25 December 2026.
