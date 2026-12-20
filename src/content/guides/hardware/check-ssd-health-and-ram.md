---
id: HW-001
title: How to Check SSD Health and RAM on Windows
description: Inspect SSD health, verify the file system, and test installed RAM using built-in Windows tools, with clear limits of what each check proves.
category: hardware
subcategory: storage
author: Editorial Team
status: published
difficulty: intermediate
os: Windows 10 / 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: 2026-12-19
updated: '2026-12-20'
locale: en
tags: [ssd, ram, hardware, diagnostics]
adminRights: true
risks: low
expectedResult: Clear readout of drive health status and current memory utilization.
quickAnswer: 'Run `Get-PhysicalDisk` in PowerShell to confirm the SSD reports HealthStatus: Healthy, scan the volume with `chkdsk C: /scan`, and test memory with `mdsched.exe`. Back up your data first if anything looks wrong.'
relatedGuides: [windows/speed-up-windows-11, windows/free-up-disk-space-windows]
sources:
- {label: 'Microsoft Learn: Get-PhysicalDisk', url: 'https://learn.microsoft.com/en-us/powershell/module/storage/get-physicaldisk'}
faq:
- {question: 'What does a Warning health status on an SSD mean?', answer: Back up your important files immediately. A Warning or Unhealthy flag indicates potential media errors or nearing drive failure.}
- {question: 'Does "Healthy" guarantee my SSD is fine?', answer: 'No. It is a positive sign, but not proof that there is no wear. "Unknown" does not prove a fault either, because the controller or driver may simply not report the data.'}
---

Before replacing parts or reinstalling Windows, a basic check of your drive and memory takes only a few minutes. These built-in tools are good for a first look, but they do not replace the manufacturer's own diagnostic utility.

## 1. Check SSD / Drive Health in PowerShell

Open PowerShell and run:

```powershell
Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, OperationalStatus, Size
```

*Read-only command. Safe to run without administrator privileges.*

Look for **HealthStatus: Healthy** and **OperationalStatus: OK**. A **Warning** or **Unhealthy** result means you should back up your files immediately.

## 2. Inspect RAM Usage and Speed

1. Press **Ctrl + Shift + Esc** to open **Task Manager**.
2. Click **Performance → Memory**.
3. Check **In use** vs **Available**, as well as **Slots used** (helpful if you plan to upgrade).

If RAM consistently stays above 85% with only a browser open, read [Why Your Browser Uses So Much RAM](/guides/internet/reduce-browser-ram-usage/).

## 3. Check the File System

To scan volume C: online without a reboot, open **Terminal (Admin)** and run:

```powershell
chkdsk C: /scan
```

*Requires Administrator rights. Read-only scan.* If errors are found, save your important files first and read the message carefully. Do not run repairs blindly on a drive that keeps disappearing from the system.

## 4. Test the Memory

1. Save your documents.
2. Press **Win + R** and type `mdsched.exe`.
3. Choose to restart now and check for problems.

After the restart, review the result. A single clean run does not guarantee that the RAM is perfectly healthy.

## 5. Back Up Your Data First

If the drive disappears, throws read errors, or freezes while working with files, make a backup as soon as possible. Do not start by formatting the disk or reinstalling Windows.
