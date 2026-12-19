---
id: "WIN-001"
title: "How to Fix Bluetooth Not Working on Windows 11"
description: "Step-by-step troubleshooting to restore missing or disconnected Bluetooth on Windows 11, from basic toggles to driver reinstalls."
category: "windows"
subcategory: "troubleshooting"
author: "Editorial Team"
status: "published"
difficulty: "beginner"
os: "Windows 11"
verifiedOsVersion: "Windows 11 23H2 / 24H2"
lastChecked: 2026-12-19
published: 2026-12-19
updated: 2026-12-19
locale: "en"
popular: true
tags: ["bluetooth", "windows-11", "drivers", "audio"]
adminRights: true
risks: "low"
expectedResult: "Bluetooth toggle reappears and your paired headset, mouse, or speaker connects normally."
quickAnswer: "Start by checking that Bluetooth is enabled and Airplane Mode is off, restart the Bluetooth Support Service (bthserv), and update or reinstall the Bluetooth adapter driver in Device Manager."
featuredImage: "/images/windows-bluetooth-flow.svg"
relatedGuides:
  - "windows/update-drivers-safely-windows"
  - "windows/speed-up-windows-11"
sources:
  - label: "Microsoft Support: Fix Bluetooth problems in Windows"
    url: "https://support.microsoft.com/en-us/windows/fix-bluetooth-problems-in-windows-723e092f-03fa-858b-5c80-131ec3fba75c"
faq:
  - question: "Why did the Bluetooth toggle disappear completely?"
    answer: "A missing toggle usually means Windows disabled the Bluetooth adapter, the driver crashed, or Airplane Mode interrupted the radio hardware. Checking Device Manager under View > Show hidden devices often reveals it."
  - question: "Will reinstalling the Bluetooth driver delete my files?"
    answer: "No. Reinstalling only resets the driver software for the Bluetooth radio. You will only need to re-pair your Bluetooth devices afterward."
changelog:
  - date: "2026-12-19"
    note: "Initial verified publication."
---

![Windows 11 Bluetooth troubleshooting flow diagram](/images/windows-bluetooth-flow.svg)

Bluetooth issues on Windows 11 usually fall into one of three categories: a disabled radio setting, a stopped Windows background service, or a corrupted wireless driver after an update. Follow these steps in order until your device reconnects.

## 1. Check Basic Settings and Airplane Mode

1. Press **Win + A** to open Quick Settings.
2. Confirm **Airplane mode** is turned **Off**.
3. Toggle **Bluetooth** **Off**, wait 10 seconds, then turn it back **On**.
4. Open **Settings → Bluetooth & devices**, remove the misbehaving device, put the device back into pairing mode, and pair it again.

## 2. Run the Windows Bluetooth Troubleshooter

1. Open **Settings → System → Troubleshoot → Other troubleshooters**.
2. Locate **Bluetooth** and click **Run**.
3. Apply any recommended fixes and restart your PC if prompted.

## 3. Restart the Bluetooth Support Service

1. Press **Win + R**, type `services.msc`, and press **Enter**.
2. Find **Bluetooth Support Service** (`bthserv`).
3. Right-click it and select **Properties**.
4. Set **Startup type** to **Automatic**.
5. If the service is stopped, click **Start** (or click **Restart** if it is already running).

You can also inspect its status safely with PowerShell:

```powershell
Get-Service -Name bthserv
```

*Requires no administrator rights to check status. Running `Restart-Service bthserv` requires an elevated PowerShell window.*

## 4. Update or Reinstall the Bluetooth Driver

1. Press **Win + X** and open **Device Manager**.
2. Expand **Bluetooth**. If it is missing, click **View → Show hidden devices**.
3. Right-click your main Bluetooth adapter (often Intel Wireless Bluetooth, Realtek, or MediaTek) and choose **Update driver → Search automatically for drivers**.
4. If the issue continues, right-click the adapter, choose **Uninstall device**, leave your files untouched, and restart Windows. Windows will automatically reinstall a clean driver on boot.

For broader driver guidance, read [How to Update Drivers Safely on Windows](/guides/windows/update-drivers-safely-windows/).

## Common Mistakes to Avoid

- Do not download third-party "driver booster" utilities that bundle unwanted software.
- Keep your headset or speaker charged and disconnected from your phone while pairing to Windows.
- On desktop PCs, verify the external Wi-Fi/Bluetooth antenna is screwed onto the motherboard ports—without it, Bluetooth range drops to less than a meter.
