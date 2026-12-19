---
id: "WIN-006"
title: "How to Fix Windows Update Error 0x80070005 (Access Denied)"
description: "Fix Windows Update error 0x80070005 caused by missing permissions, blocked security software, or a corrupted update cache."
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
tags: ["windows-update", "0x80070005", "access-denied", "errors"]
adminRights: true
risks: "low"
expectedResult: "Windows Update finishes installing pending patches without returning Access Denied (0x80070005)."
quickAnswer: "Sign in with an administrator account, temporarily pause third-party antivirus shields, run the Windows Update Troubleshooter, and repair system files with DISM and SFC."
relatedGuides:
  - "windows/fix-windows-update-errors"
  - "windows/free-up-disk-space-windows"
sources:
  - label: "Microsoft Support: Troubleshoot problems updating Windows"
    url: "https://support.microsoft.com/en-us/windows/troubleshoot-problems-updating-windows-188c2b0f-10a7-d72f-65b8-32d177eb136c"
faq:
  - question: "Does error 0x80070005 mean my PC has a virus?"
    answer: "Not necessarily. It most often means Windows lacks permission to write an update file because of a standard account restriction or overprotective security software."
  - question: "Should I turn off Microsoft Defender permanently?"
    answer: "No. Never disable Microsoft Defender permanently. Only pause third-party antivirus protection briefly while testing the update, then re-enable it immediately."
changelog:
  - date: "2026-12-19"
    note: "Initial verified publication."
---

Error `0x80070005` translates directly to **Access is denied**. Windows Update hits this code when it cannot read, replace, or register a file during installation.

## 1. Confirm You Are Using an Administrator Account

1. Open **Settings → Accounts → Your info**.
2. Check that your account shows **Administrator** directly under your name.
3. If it says **Standard user**, sign into an administrator account and re-run **Settings → Windows Update**.

## 2. Check Third-Party Antivirus Software

Some third-party security suites lock system folders while updates unpack. Temporarily pause real-time scanning inside your third-party antivirus, retry Windows Update, and **turn protection back on right away** afterward.

## 3. Reset the SoftwareDistribution Cache

Open **Terminal (Admin)** and run these commands to pause the update services and rename the cached download folder:

```powershell
net stop wuauserv
net stop bits
Rename-Item C:\Windows\SoftwareDistribution SoftwareDistribution.old -ErrorAction SilentlyContinue
net start bits
net start wuauserv
```

*Requires Administrator rights. Renaming `SoftwareDistribution` forces Windows Update to download a clean copy of pending updates without deleting personal files.*

## 4. Repair System Files with DISM and SFC

If the error still returns, follow the repair commands in [How to Fix Windows Update Errors (0x80070002 & More)](/guides/windows/fix-windows-update-errors/), then restart your PC and try updating again.
