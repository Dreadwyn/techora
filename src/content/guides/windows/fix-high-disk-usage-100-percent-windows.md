---
id: "WIN-010"
title: "How to Fix 100% Disk Usage on Windows 10 and 11"
description: "Identify and stop the exact process spiking Disk usage to 100% in Task Manager on HDD and SSD Windows systems."
category: "windows"
subcategory: "performance"
author: "Editorial Team"
status: "published"
difficulty: "intermediate"
os: "Windows 10 / 11"
verifiedOsVersion: "Windows 11 23H2 / 24H2"
lastChecked: 2026-12-19
published: 2026-12-19
updated: 2026-12-19
locale: "en"
tags: ["disk-usage", "task-manager", "performance", "ssd"]
adminRights: true
risks: "low"
expectedResult: "Idle Disk usage drops below 10% and overall system responsiveness returns to normal."
quickAnswer: "Sort Task Manager by the Disk column to identify the active process (often Windows Update, Defender, or Search indexing), wait for scheduled scans to complete, and check drive health with `Get-PhysicalDisk`."
relatedGuides:
  - "windows/speed-up-windows-11"
  - "hardware/check-ssd-health-and-ram"
  - "windows/free-up-disk-space-windows"
sources:
  - label: "Microsoft Support: Tips to improve PC performance in Windows"
    url: "https://support.microsoft.com/en-us/windows/tips-to-improve-pc-performance-in-windows-b3b3ef5b-5953-fb6a-2528-4bbed82fba96"
faq:
  - question: "Why does 100% disk usage happen much more often on HDDs?"
    answer: "Mechanical hard drives handle far fewer random reads/writes per second than SSDs, so background Windows updates or antivirus scans quickly saturate them."
  - question: "Is it safe to disable SysMain (Superfetch)?"
    answer: "It is generally safe on SSDs to test whether SysMain is causing spikes, though leaving it enabled rarely hurts healthy SSD performance."
changelog:
  - date: "2026-12-19"
    note: "Initial verified publication."
---

When **Disk** stays pinned at **100%** in Task Manager, opening apps feels painfully slow and the cursor may stutter. Always find the exact process first before changing services.

## 1. Identify the Top Process in Task Manager

1. Press **Ctrl + Shift + Esc**.
2. In **Processes**, click the **Disk** column header so the highest consumer rises to the top.
3. Common temporary spikes include **Antimalware Service Executable**, **Windows Modules Installer Worker**, and **Microsoft Windows Search Indexer**—these usually drop back to 0–5% after 10–15 minutes.

## 2. Check Drive Health and Free Space

A nearly full or failing drive struggles to complete basic writes. Check health right now using [How to Check SSD Health and RAM Usage](/guides/hardware/check-ssd-health-and-ram/) and clear unused files via [How to Free Up Disk Space on Drive C:](/guides/windows/free-up-disk-space-windows/).

## 3. Disable Heavy Startup Programs

Follow [How to Speed Up Windows 11 Safely](/guides/windows/speed-up-windows-11/) to stop background launchers and cloud sync tools from thrashing the disk right after boot.

## 4. Check for File System Errors

If Task Manager shows 100% Disk even at very low MB/s transfer speeds (e.g. 1–2 MB/s), back up important data immediately and run a quick read-only check in **Terminal (Admin)**:

```powershell
chkdsk C: /scan
```

*Requires Administrator rights. Scans NTFS metadata online without rebooting.*
