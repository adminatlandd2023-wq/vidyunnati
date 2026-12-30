# Firmware, UEFI and the Boot Path

**Outcome:** Describe what happens between pressing power and loading an OS.

Firmware starts the system, initializes hardware, and chooses a boot device. UEFI is the modern firmware environment used by many PCs. It exposes settings for boot order, memory profiles, device modes, and security features. The operating system takes over after the firmware locates a suitable bootloader.

## Apply the idea

Firmware updates can improve compatibility or fix defects, but they carry interruption risk. Follow the exact motherboard vendor procedure and verify model and revision. Record existing settings before changing them, and use a reliable power source during an update.

## Try it

If a new drive is absent from the OS installer, which firmware and physical checks would you make first?

**Source:** [Further reading](https://www.asus.com/global/support/faq/1044348/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Firmware, UEFI and the Boot Path**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Firmware, UEFI and the Boot Path** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
