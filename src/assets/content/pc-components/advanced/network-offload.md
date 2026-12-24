# Network Offload and SmartNICs

**Outcome:** Describe why some networking work moves away from the CPU.

Network interfaces may offload checksum calculation, packet segmentation, encryption, or virtualization tasks. More capable SmartNICs and data processing units can handle selected infrastructure work near the network port. Offload reduces some CPU load, but it adds hardware, driver, firmware, and operational complexity.

## Apply the idea

Use measurement before enabling a feature. A desktop browsing workload rarely justifies data-center hardware. In a server, record CPU use, throughput, latency, and packet errors before and after changes. Verify what a particular NIC and operating system actually support.

## Try it

What metric would show whether an offload reduced CPU work without hurting latency?

**Source:** [Further reading](https://www.nvidia.com/en-us/networking/products/data-processing-unit/). Reviewed 25 December 2026.
