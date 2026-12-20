---
id: WIN-012
title: How to Fix No Sound on Windows 11
description: Restore missing audio on Windows 11 by checking the output device, running the audio troubleshooter, restarting audio services, and fixing drivers.
category: windows
subcategory: troubleshooting
author: Editorial Team
status: published
difficulty: beginner
os: Windows 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: '2026-12-20'
updated: '2026-12-20'
locale: en
popular: true
tags: [sound, audio, windows-11, drivers]
adminRights: true
risks: low
expectedResult: Audio plays through your speakers or headphones again and the volume meter reacts to sound.
quickAnswer: Click the speaker icon and select the correct output device, make sure nothing is muted, run the Audio troubleshooter in Settings, then restart the Windows Audio service and reinstall the audio driver if needed.
relatedGuides: [windows/update-drivers-safely-windows, windows/fix-bluetooth-not-working-windows-11]
sources:
- {label: 'Microsoft Support: Fix sound or audio problems in Windows', url: 'https://support.microsoft.com/en-us/windows/fix-sound-or-audio-problems-in-windows-73025246-b61c-40fb-671a-2535c7cd56c8'}
faq:
- {question: 'Why does sound play through my monitor instead of my speakers?', answer: 'Windows picks the last connected output. HDMI and DisplayPort monitors often register as audio devices, so select your speakers or headphones manually in the output list.'}
- {question: 'Is it safe to uninstall the audio driver?', answer: 'Yes. Uninstalling the device does not delete personal files. After a restart, Windows installs a generic driver automatically, and you can then install the manufacturer driver if needed.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

When Windows 11 suddenly goes silent, the cause is usually the wrong output device, a muted channel, or a crashed audio service, and only rarely broken hardware.

## 1. Check the Output Device and Volume

1. Click the **speaker icon** in the taskbar and make sure the volume is not at 0 and not muted.
2. Click the arrow next to the volume slider and select the correct output: your speakers or headphones, not a monitor or a disconnected Bluetooth device.
3. Right-click the speaker icon, open **Sound settings**, and check **Volume mixer** to make sure the specific app is not muted.
4. Unplug and replug headphones or speakers, and try another USB or audio port.

## 2. Run the Audio Troubleshooter

1. Open **Settings → System → Troubleshoot → Other troubleshooters**.
2. Find **Audio** and click **Run**.
3. Apply the suggested fix and test the sound.

## 3. Restart the Windows Audio Service

Open **Terminal (Admin)** and run:

```powershell
Restart-Service -Name Audiosrv -Force
```

*Requires Administrator rights. Briefly interrupts all audio, then restores the service without a reboot.*

## 4. Turn Off Audio Enhancements

1. Open **Settings → System → Sound** and select your output device.
2. Set **Audio enhancements** to **Off** and test again. Some enhancement packages conflict with updated drivers.

## 5. Reinstall or Roll Back the Audio Driver

1. Press **Win + X** and open **Device Manager**.
2. Expand **Sound, video and game controllers**.
3. Right-click your audio device and choose **Uninstall device**, then restart Windows.
4. If the problem started after a driver update, open the device properties, switch to the **Driver** tab, and click **Roll Back Driver**.

For safe driver sources, read [How to Update Drivers Safely on Windows](/guides/windows/update-drivers-safely-windows/). If the problem is only with a wireless headset, see [How to Fix Bluetooth Not Working on Windows 11](/guides/windows/fix-bluetooth-not-working-windows-11/).
