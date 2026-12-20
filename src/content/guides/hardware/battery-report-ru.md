---
id: "HW-RU-001"
title: "Как проверить аккумулятор ноутбука в Windows"
description: "Создание batteryreport и правильная интерпретация проектной и текущей ёмкости."
category: "hardware"
subcategory: "diagnostics"
author: "Editorial Team"
status: "published"
difficulty: "beginner"
os: "Windows 10 / 11"
verifiedOsVersion: "Windows 11 24H2"
lastChecked: 2026-12-20
published: 2026-12-20
updated: 2026-12-20
locale: "ru"
tags: ["battery", "powercfg"]
adminRights: false
risks: "low"
quickAnswer: "Отчёт batteryreport показывает Design Capacity и Full Charge Capacity."
sources:
  - label: "Официальная документация Microsoft"
    url: "https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options"
---

Windows умеет создавать HTML-отчёт об аккумуляторе. Он содержит сведения о проектной ёмкости, полной ёмкости при последней зарядке и истории использования.

## 1. Создайте отчёт

Откройте командную строку и выполните:

```cmd
powercfg /batteryreport
```

Windows выведет путь к HTML-файлу. Откройте его в браузере. Для стандартного отчёта обычно не требуются права администратора.

## 2. Найдите Installed batteries

- **DESIGN CAPACITY** — проектная ёмкость аккумулятора.
- **FULL CHARGE CAPACITY** — оценка ёмкости, доступной при полной зарядке.
- **CYCLE COUNT** — число циклов, если контроллер передаёт эти данные.

## 3. Оцените износ

Для ориентировочной оценки разделите Full Charge Capacity на Design Capacity и умножьте на 100%. Это не лабораторное измерение: результат зависит от калибровки и контроллера батареи.

## Важно

Отчёт не определяет безопасность аккумулятора. Если батарея вздулась, корпус деформирован или появился необычный запах, прекратите использование ноутбука и обратитесь в сервис. Не вскрывайте аккумулятор.
