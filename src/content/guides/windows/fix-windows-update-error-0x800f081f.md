---
id: "WIN-007"
title: "How to Fix Windows Update Error 0x800f081f on Windows 11"
description: "Resolve error 0x800f081f when installing cumulative updates or .NET Framework 3.5 using DISM, SFC, and clean component repair."
category: "windows"
subcategory: "updates"
author: "Editorial Team"
status: "published"
difficulty: "intermediate"
os: "Windows 10 / 11"
verifiedOsVersion: "Windows 11 23H2 / 24H2"
lastChecked: 2026-12-19
published: 2026-12-19
updated: 2026-12-19
locale: "en"
tags: ["windows-update", "0x800f081f", "dotnet", "dism"]
adminRights: true
risks: "medium"
expectedResult: "Cumulative updates or .NET Framework 3.5 install cleanly without missing source file errors."
quickAnswer: "Run `DISM /Online /Cleanup-Image /RestoreHealth` followed by `sfc /scannow` in an elevated terminal, ensure .NET Framework 3.5 is enabled if needed, and verify at least 15 GB of free space on C:."
relatedGuides:
  - "windows/fix-windows-update-errors"
  - "windows/fix-windows-update-error-0x80070005"
sources:
  - label: "Microsoft Learn: Repair a Windows image"
    url: "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/repair-a-windows-image"
faq:
  - question: "What causes error 0x800f081f?"
    answer: "It usually means Windows cannot find required source files in the component store (WinSxS), often during cumulative updates or when turning on .NET Framework 3.5."
  - question: "Will RestoreHealth erase my apps or files?"
    answer: "No. DISM only repairs Windows system image components and keeps your installed programs and personal files untouched."
changelog:
  - date: "2026-12-19"
    note: "Initial verified publication."
---

Error `0x800f081f` means **source files could not be found**. It shows up most frequently during monthly Windows cumulative updates or when enabling **.NET Framework 3.5** for older apps and games.

## 1. Check Free Space on Drive C:

Make sure your system drive has at least **15–20 GB** of free capacity before repairing the component store. If space is tight, start with [How to Free Up Disk Space on Drive C:](/guides/windows/free-up-disk-space-windows/).

## 2. Repair the Windows Component Store with DISM

Open **Terminal (Admin)** and run:

```powershell
DISM /Online /Cleanup-Image /RestoreHealth
```

*Requires Administrator rights. Connects to Windows Update to download healthy replacement files for damaged system components.*

Wait until it reaches **100%** (typically 5–15 minutes on an SSD).

## 3. Run System File Checker

Immediately after DISM completes, run:

```powershell
sfc /scannow
```

*Requires Administrator rights. Replaces corrupted protected OS files using the repaired component store.*

Restart your PC once finished.

## 4. Check .NET Framework 3.5 (If Triggered by an App)

1. Press **Win + R**, type `optionalfeatures`, and press **Enter**.
2. Check **.NET Framework 3.5 (includes .NET 2.0 and 3.0)**.
3. Click **OK** and let Windows Update download the required files.

If Windows Update itself is still blocked after restarting, see [How to Fix Windows Update Error 0x80070005](/guides/windows/fix-windows-update-error-0x80070005/).
