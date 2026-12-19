---
id: "HW-001"
title: "How to Check SSD Health and RAM Usage on Windows"
description: "Quickly inspect drive health, SSD wear level, and installed RAM capacity using built-in Windows tools."
category: "hardware"
subcategory: "storage"
author: "Editorial Team"
status: "published"
difficulty: "intermediate"
os: "Windows 10 / 11"
verifiedOsVersion: "Windows 11 23H2 / 24H2"
lastChecked: 2026-12-19
published: 2026-12-19
updated: 2026-12-19
locale: "en"
tags: ["ssd", "ram", "hardware", "diagnostics"]
adminRights: false
risks: "low"
expectedResult: "Clear readout of drive health status and current memory utilization."
quickAnswer: "Run `Get-PhysicalDisk` in PowerShell to verify your SSD shows HealthStatus: Healthy, and inspect Task Manager > Performance > Memory to check RAM speed and free capacity."
relatedGuides:
  - "windows/speed-up-windows-11"
  - "windows/free-up-disk-space-windows"
sources:
  - label: "Microsoft Learn: Get-PhysicalDisk"
    url: "https://learn.microsoft.com/en-us/powershell/module/storage/get-physicaldisk"
faq:
  - question: "What does a Warning health status on an SSD mean?"
    answer: "Back up your important files immediately. A Warning or Unhealthy flag indicates potential media errors or nearing drive failure."
---

Before replacing parts or reinstalling Windows, checking your SSD health and memory usage takes less than two minutes.

## 1. Check SSD / Drive Health in PowerShell

Open PowerShell and run:

```powershell
Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, OperationalStatus
```

*Read-only command. Safe to run without administrator privileges.*

Look for **HealthStatus: Healthy** and **OperationalStatus: OK**.

## 2. Inspect RAM Usage and Speed

1. Press **Ctrl + Shift + Esc** to open **Task Manager**.
2. Click **Performance → Memory**.
3. Check **In use** vs **Available**, as well as **Slots used** (helpful if you plan to upgrade).

If RAM consistently stays above 85% with only a browser open, check [How to Reduce Browser RAM Usage](/guides/internet/reduce-browser-ram-usage/).
