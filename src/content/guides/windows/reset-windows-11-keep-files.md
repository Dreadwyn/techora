---
id: WIN-014
title: How to Reset Windows 11 Without Losing Your Files
description: Reinstall Windows 11 and keep your personal files with the built-in Reset this PC feature, including how to prepare and choose the right options.
category: windows
subcategory: troubleshooting
author: Editorial Team
status: published
difficulty: intermediate
os: Windows 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: '2026-12-20'
updated: '2026-12-20'
locale: en
popular: true
tags: [reset-pc, recovery, windows-11, reinstall]
adminRights: true
risks: medium
expectedResult: Windows 11 is reinstalled with default settings while your personal files in your user folders are kept.
quickAnswer: Back up important data first, then open Settings → System → Recovery → Reset this PC, choose Keep my files, pick Cloud download or Local reinstall, and keep the laptop plugged in until it finishes.
relatedGuides: [windows/fix-windows-update-errors, windows/free-up-disk-space-windows]
sources:
- {label: 'Microsoft Support: Windows help center', url: 'https://support.microsoft.com/en-us/windows'}
faq:
- {question: 'Will Reset this PC remove my installed programs?', answer: 'Yes. With Keep my files, Windows keeps personal files but removes installed apps and resets settings to defaults. Reinstall your programs afterwards.'}
- {question: 'Should I choose Cloud download or Local reinstall?', answer: 'Cloud download fetches a fresh copy of Windows and is more reliable if system files are damaged, but it needs a stable connection and several gigabytes of traffic. Local reinstall reuses files already on the PC and is faster.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

**Reset this PC** reinstalls Windows 11 and can keep your personal files. It is a good fix when the system is slow, unstable, or damaged and simpler repairs such as [fixing update errors](/guides/windows/fix-windows-update-errors/) did not help.

## Before You Begin

1. **Back up your files** to an external drive or cloud storage even though you plan to keep them. A failed reset or power loss can cause data loss.
2. Make a list of programs you will need to reinstall, and note license keys and the sign-in details for your Microsoft account.
3. If your drive is encrypted with BitLocker, make sure you have the recovery key.
4. On a laptop, keep the charger connected for the whole process.
5. Make sure drive C: has at least 15–20 GB of free space. If not, see [How to Free Up Disk Space on Drive C:](/guides/windows/free-up-disk-space-windows/).

## 1. Start the Reset

1. Open **Settings → System → Recovery**.
2. Next to **Reset this PC**, click **Reset PC**.
3. Choose **Keep my files**.

## 2. Choose How Windows Is Reinstalled

- **Cloud download**: downloads a fresh copy of Windows. Better when system files are corrupted.
- **Local reinstall**: rebuilds Windows from files already on the PC. Faster and works without internet.

## 3. Review and Confirm

Check the summary screen: it lists that apps will be removed and settings reset. Click **Next**, then **Reset**. The PC restarts several times and may take from 30 minutes to a couple of hours.

## After the Reset

1. Sign in and run **Settings → Windows Update** until no updates remain.
2. Reinstall your programs from official sources and update drivers using [How to Update Drivers Safely on Windows](/guides/windows/update-drivers-safely-windows/).
3. Restore settings and check that your files are in place.

*A reset is not a replacement for a backup. Never treat Keep my files as a guarantee that nothing will be lost.*
