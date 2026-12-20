---
id: WIN-015
title: How to Create a Windows 11 Bootable USB Drive
description: Make a Windows 11 installation USB with Microsoft's official Media Creation Tool and boot from it to install or repair Windows.
category: windows
subcategory: installation
author: Editorial Team
status: published
difficulty: beginner
os: Windows 10 / 11
verifiedOsVersion: Windows 11 23H2 / 24H2
lastChecked: '2026-12-20'
published: '2026-12-20'
updated: '2026-12-20'
locale: en
popular: true
tags: [bootable-usb, windows-11, installation, media-creation-tool]
adminRights: true
risks: medium
expectedResult: A USB flash drive that boots into the Windows 11 setup so you can install or repair Windows.
quickAnswer: Download the Windows 11 Installation Media tool from microsoft.com, run it with an empty USB drive of at least 8 GB, choose USB flash drive, and wait until the drive is created. All data on the USB drive will be erased.
relatedGuides: [windows/reset-windows-11-keep-files, windows/free-up-disk-space-windows]
sources:
- {label: 'Microsoft: Download Windows 11', url: 'https://www.microsoft.com/software-download/windows11'}
faq:
- {question: 'What size USB drive do I need?', answer: Microsoft requires a blank USB flash drive of at least 8 GB. Any data on it is erased during the process.}
- {question: 'Why does my PC not boot from the USB drive?', answer: 'Open the boot menu (usually F12, F10, F9, Esc, or F8 right after power-on, depending on the manufacturer) and choose the USB device. If it is not listed, check the USB port and the UEFI boot settings.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

A bootable USB drive lets you install Windows 11 on a new PC, reinstall it on a broken one, or use the repair tools when the system will not start.

## Before You Begin

- Use a USB flash drive of **at least 8 GB**. **Everything on it will be erased**, so copy off any files you need.
- Use a working PC with internet access and about 6–8 GB of free disk space for the download.
- Check that the target PC meets Windows 11 requirements, including TPM 2.0 and UEFI with Secure Boot capability.

## 1. Download the Official Tool

Open [Microsoft's Download Windows 11 page](https://www.microsoft.com/software-download/windows11) and under **Create Windows 11 Installation Media** click **Download Now**. Always download it from Microsoft, not from third-party mirrors.

## 2. Create the Installation Media

1. Insert the USB drive and run the downloaded tool. Accept the license terms.
2. Keep the recommended language and edition, or clear **Use the recommended options** to choose your own.
3. Select **USB flash drive** and pick your drive from the list.
4. Wait while Windows downloads and writes the files. This can take 20–60 minutes depending on your connection.
5. Click **Finish** when the tool reports that the drive is ready.

## 3. Boot from the USB Drive

1. Plug the drive into the target PC and turn it on.
2. Immediately press the boot menu key (commonly **F12**, **F10**, **F9**, **Esc**, or **F8**; it varies by manufacturer).
3. Select the USB device and follow the Windows Setup instructions.

## Tips

- If you only need to fix problems, choose **Repair your computer** on the first setup screen instead of installing.
- Back up your files before installing: a clean installation can delete everything on the selected drive.
- After installation, run Windows Update and follow [How to Update Drivers Safely on Windows](/guides/windows/update-drivers-safely-windows/).
