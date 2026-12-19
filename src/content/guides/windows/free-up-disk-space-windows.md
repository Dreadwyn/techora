---
id: "WIN-003"
title: "How to Free Up Disk Space on Drive C: Safely"
description: "Recover gigabytes of space on Windows 10 and 11 using Storage Sense, Disk Cleanup, and safe Downloads review."
category: "windows"
subcategory: "performance"
author: "Editorial Team"
status: "published"
difficulty: "beginner"
os: "Windows 10 / 11"
verifiedOsVersion: "Windows 11 23H2 / 24H2"
lastChecked: 2026-12-19
published: 2026-12-19
updated: 2026-12-19
locale: "en"
popular: true
tags: ["disk-space", "windows", "storage", "cleanup"]
adminRights: true
risks: "low"
expectedResult: "Safely recover 5–30 GB of disk space from temporary files, update leftovers, and unused downloads."
quickAnswer: "Enable Storage Sense in Settings, run Disk Cleanup as Administrator to remove old Windows Update files, empty the Recycle Bin, and uninstall large apps you no longer use."
featuredImage: "/images/windows-disk-cleanup-map.svg"
relatedGuides:
  - "windows/speed-up-windows-11"
  - "windows/fix-windows-update-errors"
sources:
  - label: "Microsoft Support: Free up drive space in Windows"
    url: "https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32"
faq:
  - question: "Is it safe to delete Previous Windows installation(s)?"
    answer: "Yes, if your PC runs fine after a major Windows upgrade. Once deleted, you will not be able to roll back to the previous OS version automatically."
---

![Safe disk cleanup priorities diagram](/images/windows-disk-cleanup-map.svg)

Running low on space on drive `C:` causes slow performance, failed Windows updates, and crashing apps. Stick to built-in Windows tools rather than manually deleting system folders.

## 1. Use Built-In Storage Sense

1. Open **Settings → System → Storage**.
2. Toggle **Storage Sense** to **On**.
3. Click **Temporary files**, select **Temporary Internet Files**, **Windows Update Cleanup**, **Delivery Optimization Files**, and **Recycle Bin**, then click **Remove files**.

## 2. Check Installed Apps and Downloads

1. In **Settings → Apps → Installed apps**, sort by **Size**.
2. Uninstall games or software you have not used in months.
3. Open **File Explorer → Downloads**, sort by **Size**, and remove old `.exe`, `.iso`, or `.zip` installers.

## 3. Run Classic Disk Cleanup (System Files)

1. Press **Win**, type `Disk Cleanup`, and open it.
2. Select drive **C:** and click **Clean up system files**.
3. Check **Windows Update Cleanup** and confirm.

## What Never to Delete Manually

Avoid deleting anything inside `C:\Windows\System32`, `C:\Windows\WinSxS`, or `C:\Program Files` manually. Deleting those files can prevent Windows from booting.
