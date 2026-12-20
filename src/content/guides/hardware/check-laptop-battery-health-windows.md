---
id: HW-002
title: How to Check Laptop Battery Health on Windows
description: Create a battery report with powercfg and learn to read design capacity, full charge capacity, and cycle count to estimate battery wear.
category: hardware
subcategory: diagnostics
author: Editorial Team
status: published
difficulty: beginner
os: Windows 10 / 11
verifiedOsVersion: Windows 11 24H2
lastChecked: '2026-12-20'
published: '2026-12-20'
updated: '2026-12-20'
locale: en
tags: [battery, powercfg, laptop, hardware]
adminRights: false
risks: low
expectedResult: A battery report that shows how much of its original capacity your laptop battery still holds.
quickAnswer: Run `powercfg /batteryreport` in a terminal, open the HTML file it creates, and divide Full Charge Capacity by Design Capacity to estimate remaining battery health.
relatedGuides: [hardware/check-ssd-health-and-ram, windows/speed-up-windows-11]
sources:
- {label: 'Microsoft Learn: Powercfg command-line options', url: 'https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options'}
faq:
- {question: 'What battery capacity is considered worn out?', answer: 'There is no universal threshold. Many laptops keep working acceptably at 70–80% of design capacity, but real-world runtime also depends on your workload and the battery controller.'}
- {question: 'Why is the cycle count missing from my report?', answer: 'Some battery controllers do not report cycle count to Windows, so the field can be empty or show zero. This does not mean the battery is new.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

Windows can generate an HTML report about your battery. It includes the design capacity, the full charge capacity at the last charge, and your usage history.

## 1. Create the Report

Open **Terminal** or Command Prompt and run:

```cmd
powercfg /batteryreport
```

Windows prints the path of the generated HTML file. By default it is saved in the folder where the terminal is open, usually your user profile. Open the file in a browser. A standard report normally does not need administrator rights.

To choose the location yourself, use:

```cmd
powercfg /batteryreport /output "%USERPROFILE%\Desktop\battery-report.html"
```

## 2. Find the "Installed batteries" Section

- **DESIGN CAPACITY**: the capacity the battery had when new.
- **FULL CHARGE CAPACITY**: the estimated capacity available at a full charge.
- **CYCLE COUNT**: the number of charge cycles, if the controller reports it.

## 3. Estimate the Wear

Divide Full Charge Capacity by Design Capacity and multiply by 100%. For example, 40,000 mWh against 50,000 mWh means about 80% of the original capacity remains. This is a rough estimate, not a laboratory measurement: the result depends on calibration and the battery controller.

## Important

The report does not determine whether a battery is safe. If the battery is swollen, the case is deformed, or you notice an unusual smell, stop using the laptop and contact a service center. Never open the battery yourself.
