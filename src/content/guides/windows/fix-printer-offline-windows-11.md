---
id: WIN-013
title: How to Fix a Printer Showing Offline on Windows 11
description: Bring an offline printer back by checking the connection, clearing the stuck print queue, turning off offline mode, and reinstalling the printer.
category: windows
subcategory: troubleshooting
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
tags: [printer, offline, print-spooler, windows-11]
adminRights: true
risks: low
expectedResult: The printer status changes from Offline to Ready and queued documents print normally.
quickAnswer: Check that the printer is on and on the same network, make sure "Use printer offline" is unticked in the print queue, clear the queue by restarting the Print Spooler service, and re-add the printer with the manufacturer driver if needed.
relatedGuides: [windows/update-drivers-safely-windows, windows/fix-wifi-no-internet-secured-windows-11]
sources:
- {label: 'Microsoft Support: Windows help center', url: 'https://support.microsoft.com/en-us/windows'}
faq:
- {question: 'Why does my Wi-Fi printer keep going offline?', answer: 'The printer may have received a new IP address from the router, while Windows still uses the old port. Giving the printer a fixed address (a DHCP reservation in the router) usually prevents this.'}
- {question: 'Will clearing the print queue delete my documents?', answer: 'It only removes pending print jobs. The original files on your computer are not affected, so you can send them to the printer again.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

A printer that is switched on but marked **Offline** in Windows is usually blocked by a connection problem, a stuck job in the queue, or an outdated driver or port.

## 1. Check the Basics

1. Make sure the printer is powered on, has paper, and shows no error lights.
2. For USB printers, replug the cable and try another port. For network printers, confirm that the printer and your PC are connected to the **same Wi-Fi network**.
3. Restart the printer and the router if the printer does not reconnect.

## 2. Turn Off "Use Printer Offline"

1. Open **Settings → Bluetooth & devices → Printers & scanners** and select your printer.
2. Click **Open print queue**.
3. In the **Printer** menu, make sure **Use Printer Offline** is **not** ticked and **Pause Printing** is not selected.

## 3. Clear a Stuck Print Queue

Open **Terminal (Admin)** and run:

```powershell
net stop spooler
Remove-Item C:\Windows\System32\spool\PRINTERS\* -Force
net start spooler
```

*Requires Administrator rights. Deletes only pending print jobs in the spool folder. Your original documents are not touched.*

## 4. Set the Printer as Default and Test

In **Printers & scanners**, select the printer and click **Set as default**. Then print a test page from **Printer properties → Print test page**.

## 5. Remove and Re-Add the Printer

1. In **Printers & scanners**, select the printer and click **Remove**.
2. Download the current driver from the printer manufacturer's support website using your exact model name.
3. Click **Add device**, or install the manufacturer's setup package, and follow the prompts.

For general driver advice, see [How to Update Drivers Safely on Windows](/guides/windows/update-drivers-safely-windows/). If your network printer is unreachable because the PC itself has no connection, start with [How to Fix "Connected, No Internet" Wi-Fi on Windows 11](/guides/windows/fix-wifi-no-internet-secured-windows-11/).
