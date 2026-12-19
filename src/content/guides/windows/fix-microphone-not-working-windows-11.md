---
id: "WIN-011"
title: "How to Fix Microphone Not Working on Windows 11"
description: "Restore a silent or undetected microphone on Windows 11 by checking privacy permissions, input selection, and audio drivers."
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
tags: ["microphone", "audio", "windows-11", "privacy"]
adminRights: false
risks: "low"
expectedResult: "Windows 11 detects your microphone and input volume bars move when you speak."
quickAnswer: "Verify microphone access is enabled in Settings > Privacy & security > Microphone, pick the right input device in Sound settings, and confirm no physical mute button or headset switch is toggled."
relatedGuides:
  - "windows/fix-bluetooth-not-working-windows-11"
  - "windows/update-drivers-safely-windows"
sources:
  - label: "Microsoft Support: Fix microphone problems in Windows"
    url: "https://support.microsoft.com/en-us/windows/fix-microphone-problems-5f230348-106d-bfa4-1db5-336f35576011"
faq:
  - question: "Why does my mic work in Discord but not in my browser?"
    answer: "Browsers require both Windows app permissions and per-site microphone permission. Click the lock/tune icon next to the website address bar and confirm Microphone is set to Allow."
  - question: "Why does my Bluetooth headset sound terrible when the mic turns on?"
    answer: "Windows switches Bluetooth headsets into Hands-Free AG Audio mode when both mic and speakers are active, which halves bandwidth."
changelog:
  - date: "2026-12-19"
    note: "Initial verified publication."
---

When apps cannot hear you on Windows 11, the problem is almost always a privacy toggle or the wrong default input device rather than broken hardware.

## 1. Check Windows Privacy Permissions

1. Open **Settings → Privacy & security → Microphone**.
2. Turn **Microphone access** **On**.
3. Turn **Let apps access your microphone** **On**.
4. Scroll down and confirm **Let desktop apps access your microphone** is also **On** (required for Discord, Zoom, OBS, and browsers).

## 2. Select the Correct Input Device

1. Go to **Settings → System → Sound**.
2. Under **Input**, select your actual microphone or headset instead of a monitor or virtual mic.
3. Click the arrow next to it, check the **Volume** slider (aim for 80–100%), and run **Start test**.

## 3. Check Hardware Mute & Drivers

Check for a physical mute button on your headset cable or laptop keyboard (`F4` / `Fn` mic key). If you use a Bluetooth headset that refuses to connect or shows no input, follow [How to Fix Bluetooth Not Working on Windows 11](/guides/windows/fix-bluetooth-not-working-windows-11/).
