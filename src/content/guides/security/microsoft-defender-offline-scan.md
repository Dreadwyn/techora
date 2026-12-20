---
id: SEC-002
title: How to Run a Microsoft Defender Offline Scan
description: Find stubborn malware that hides while Windows is running by using the built-in Microsoft Defender Offline scan, plus what to do after threats are found.
category: security
subcategory: malware
author: Editorial Team
status: published
difficulty: intermediate
os: Windows 10 / 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: '2026-12-20'
updated: '2026-12-20'
locale: en
popular: true
tags: [malware, defender, antivirus, security]
adminRights: true
risks: low
expectedResult: A full scan outside of the running Windows session completes and any found threats are quarantined or removed.
quickAnswer: Update Windows Security, open Windows Security → Virus & threat protection → Scan options, choose Microsoft Defender Antivirus (offline scan), click Scan now, and let the PC restart and scan for about 15 minutes.
relatedGuides: [security/set-up-two-factor-authentication, windows/speed-up-windows-11]
sources:
- {label: 'Microsoft Support: Stay protected with Windows Security', url: 'https://support.microsoft.com/en-us/windows/stay-protected-with-windows-security-2ae0363d-0ada-c064-8b56-6a39afb6a963'}
faq:
- {question: 'Does the offline scan delete my files?', answer: 'No. It only looks for malware and quarantines or removes malicious items. Still, keep regular backups of important data.'}
- {question: 'How often should I run an offline scan?', answer: Not regularly. Real-time protection and normal scans cover everyday use. Run an offline scan when you suspect an infection that normal scans do not detect.}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

Some malware, such as rootkits, can hide while Windows is running. **Microsoft Defender Offline** restarts the PC into a trusted environment and scans before the system fully loads, which makes hidden threats easier to find.

## Before You Begin

- Save your work. The PC will restart during the scan.
- Update the system first: open **Settings → Windows Update** and install pending updates so that security definitions are current.
- Do not disable Microsoft Defender permanently. If you use a third-party antivirus, keep it as your main protection and use this scan as a second opinion.

## 1. Start the Offline Scan

1. Open **Start**, type **Windows Security**, and open it.
2. Select **Virus & threat protection**.
3. Under **Current threats**, click **Scan options**.
4. Choose **Microsoft Defender Antivirus (offline scan)** and click **Scan now**.
5. Confirm when Windows asks to restart.

## 2. Wait for the Scan to Finish

The PC restarts into a blue scan screen. The scan usually takes about 15 minutes, after which Windows starts normally.

## 3. Review the Results

1. Open **Windows Security → Virus & threat protection → Protection history**.
2. Open the latest entry to see what was detected and what action was taken.
3. Remove or restore items only if you are sure what they are.

## After Threats Are Found

1. From a **clean device**, change the passwords of important accounts, starting with your primary email.
2. Turn on two-step verification using [How to Set Up Two-Factor Authentication (2FA) Safely](/guides/security/set-up-two-factor-authentication/).
3. If problems continue, back up your files and consider [resetting Windows](/guides/windows/reset-windows-11-keep-files/).

*Never download "free scanners" from pop-ups or unknown sites: many of them are malware themselves.*
