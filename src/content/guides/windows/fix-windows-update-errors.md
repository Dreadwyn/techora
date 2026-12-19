---
id: "WIN-004"
title: "How to Fix Windows Update Errors (0x80070002 & More)"
description: "Fix stuck or failing Windows 10 and 11 updates by running the troubleshooter, resetting the update cache, and repairing system files."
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
popular: true
tags: ["windows-update", "errors", "sfc", "dism"]
adminRights: true
risks: "medium"
expectedResult: "Windows Update downloads and installs pending patches without repeating error codes."
quickAnswer: "Verify at least 15 GB of free disk space, run the Windows Update Troubleshooter, repair system files with SFC and DISM, and restart the update service."
relatedGuides:
  - "windows/free-up-disk-space-windows"
  - "windows/update-drivers-safely-windows"
sources:
  - label: "Microsoft Support: Troubleshoot problems updating Windows"
    url: "https://support.microsoft.com/en-us/windows/troubleshoot-problems-updating-windows-188c2b0f-10a7-d72f-65b8-32d177eb136c"
faq:
  - question: "How long should DISM and SFC take?"
    answer: "Typically 5 to 15 minutes on an SSD. Avoid closing the terminal window until it reaches 100%."
---

Windows Update errors such as `0x80070002`, `0x800f081f`, or updates stuck at 0% usually point to insufficient free space, a corrupted download cache, or damaged system files.

## 1. Check Free Space and Basic Connectivity

Make sure drive `C:` has at least **15–20 GB** of free space. If it is nearly full, complete [How to Free Up Disk Space on Drive C:](/guides/windows/free-up-disk-space-windows/) first.

## 2. Run the Windows Update Troubleshooter

1. Go to **Settings → System → Troubleshoot → Other troubleshooters**.
2. Click **Run** next to **Windows Update**.
3. Follow the prompts and restart your computer.

## 3. Repair System Files with DISM and SFC

Open **Terminal (Admin)** or **PowerShell as Administrator** and run these two commands one after the other:

```powershell
DISM /Online /Cleanup-Image /RestoreHealth
```

*Requires Administrator rights. Connects to Windows Update servers to repair the component store image.*

After DISM finishes, run:

```powershell
sfc /scannow
```

*Requires Administrator rights. Scans and repairs protected Windows system files without touching personal data.*

Restart your PC once both commands complete, then open **Settings → Windows Update** and check again.
