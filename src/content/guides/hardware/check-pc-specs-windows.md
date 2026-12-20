---
id: HW-003
title: How to Check Your PC Specs on Windows 10 and 11
description: Find your processor, RAM, graphics card, storage, and Windows version using Settings, Task Manager, DirectX Diagnostic Tool, and PowerShell.
category: hardware
subcategory: diagnostics
author: Editorial Team
status: published
difficulty: beginner
os: Windows 10 / 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: '2026-12-20'
updated: '2026-12-20'
locale: en
tags: [specs, cpu, ram, gpu, hardware]
adminRights: false
risks: low
expectedResult: You know your exact CPU, RAM, GPU, storage, and Windows version, ready for compatibility checks or upgrades.
quickAnswer: Open Settings → System → About for CPU, RAM, and Windows version, and Task Manager → Performance for GPU, memory speed, and disks. For full details, run dxdiag or msinfo32.
relatedGuides: [hardware/check-ssd-health-and-ram, windows/speed-up-windows-11]
sources:
- {label: 'Microsoft Learn: Get-CimInstance', url: 'https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance'}
faq:
- {question: 'How do I know if my PC can run Windows 11?', answer: 'Check that you have a compatible 64-bit processor, at least 4 GB of RAM, 64 GB of storage, UEFI with Secure Boot capability, and TPM 2.0. The PC Health Check app from Microsoft tests this automatically.'}
- {question: 'Where can I find my exact graphics card model?', answer: 'Open Task Manager → Performance and select GPU, or run dxdiag and check the Display tab.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

Knowing your specs helps you choose compatible software, decide on upgrades, and describe your problem accurately when asking for support.

## 1. Quick Overview in Settings

Open **Settings → System → About**. Under **Device specifications** you will see the processor, installed RAM, system type (32- or 64-bit), and device name. Under **Windows specifications** you will find the edition and version.

## 2. Detailed Hardware View in Task Manager

1. Press **Ctrl + Shift + Esc** and open **Performance**.
2. Select **CPU** for the model, cores, and speed. Select **Memory** for size, speed, and used slots. Select **GPU** for the graphics card and its memory. Select each **Disk** for the model and type (SSD or HDD).

## 3. Full Report with DxDiag or System Information

- Press **Win + R**, type `dxdiag`, and press **Enter**. The **System** and **Display** tabs show processor, memory, graphics card, and driver version.
- Press **Win + R**, type `msinfo32`, and press **Enter** for a complete summary including BIOS version and motherboard model.

## 4. Use PowerShell for Copy-Ready Details

```powershell
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion
Get-CimInstance Win32_PhysicalMemory | Select-Object Manufacturer, Capacity, Speed
```

*Read-only commands. Safe to run without administrator privileges.* The memory capacity is shown in bytes.

Next, check the health of your storage and memory with [How to Check SSD Health and RAM on Windows](/guides/hardware/check-ssd-health-and-ram/).
