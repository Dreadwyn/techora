---
id: WIN-009
title: How to Fix "Connected, No Internet" Wi-Fi on Windows 11
description: Fix Windows 11 connected to Wi-Fi with no internet access by renewing your IP lease, flushing DNS, and checking router settings.
category: windows
subcategory: troubleshooting
author: Editorial Team
status: published
difficulty: beginner
os: Windows 10 / 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: 2026-12-19
updated: '2026-12-20'
locale: en
tags: [wifi, no-internet, dns, windows-11]
adminRights: true
risks: low
expectedResult: Windows 11 reconnects to your Wi-Fi network with full internet access.
quickAnswer: Test whether other devices have internet on the same Wi-Fi, restart your router, disconnect VPN or proxy, then run `ipconfig /flushdns` and renew your IP address in an elevated terminal.
relatedGuides: [windows/update-drivers-safely-windows, internet/reduce-browser-ram-usage]
sources:
- {label: 'Microsoft Support: Fix Wi-Fi connection issues in Windows', url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c'}
faq:
- {question: 'What does ''No Internet, Secured'' mean?', answer: 'Your PC successfully authenticated with the Wi-Fi router using the password, but it cannot reach external websites because of a DNS, IP, VPN, or ISP issue.'}
- {question: 'Should I run a full Network Reset?', answer: Only as a last resort. Network Reset removes saved Wi-Fi passwords and resets virtual adapters.}
changelog:
- {date: '2026-12-19', note: Initial verified publication.}
---

Seeing **No Internet, Secured** means your laptop is connected to the router locally, but traffic is not reaching the outside web. The cause can be the router, your provider, DNS, a proxy, or the PC itself. Work through the steps in order and do not start with a network reset.

## 1. Check Whether the Issue Is Your PC or Your Router

1. Open a webpage on your phone while connected to the same Wi-Fi.
2. If your phone also has no internet, unplug your modem/router for 30 seconds, plug it back in, and wait 2 minutes.
3. If your phone works fine, continue below on your Windows PC.

## 2. Disconnect Any Active VPN or Proxy

VPN kill-switches frequently block all web requests after waking from sleep. Open your VPN app, disconnect completely, and test a website again.

Then open **Settings → Network & internet → Proxy**. If you do not use a work proxy, make sure no unknown manual configuration is enabled. Do not change settings managed by your organization.

## 3. Flush DNS and Renew Your IP Address

Open **Terminal (Admin)** and run:

```powershell
ipconfig /flushdns
ipconfig /release
ipconfig /renew
```

*Requires Administrator rights for releasing and renewing the network adapter lease. Temporarily drops your connection for a few seconds.*

## 4. Check Wi-Fi Drivers

If the connection keeps dropping after updating Windows, follow [How to Update Drivers Safely on Windows](/guides/windows/update-drivers-safely-windows/) to install the latest official wireless driver from Intel, Realtek, or your laptop manufacturer.

## 5. Network Reset: The Last Step

Open **Settings → Network & internet → Advanced network settings → Network reset**. This reinstalls network adapters and restores defaults. You may need to set up VPN clients and virtual adapters again, and saved Wi-Fi passwords will be removed.

If the problem remains, write down the exact error message and check whether the internet works on other devices.
