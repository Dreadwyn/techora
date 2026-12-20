---
id: NET-002
title: How to Change Your DNS Server on Windows 11
description: Switch to Cloudflare or Google public DNS in Windows 11 to fix site-loading errors and try encrypted DNS, and learn how to undo the change.
category: internet
subcategory: networking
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
tags: [dns, cloudflare, google-dns, networking]
adminRights: true
risks: low
expectedResult: Windows uses the DNS server you selected and websites resolve normally.
quickAnswer: Open Settings → Network & internet → Wi-Fi (or Ethernet) → Hardware properties → DNS server assignment → Edit, choose Manual, enter 1.1.1.1 and 1.0.0.1 (Cloudflare) or 8.8.8.8 and 8.8.4.4 (Google), then save and flush the DNS cache.
relatedGuides: [windows/fix-wifi-no-internet-secured-windows-11, internet/reduce-browser-ram-usage]
sources:
- {label: 'Cloudflare Docs: 1.1.1.1 public resolver', url: 'https://developers.cloudflare.com/1.1.1.1/'}
- {label: 'Google Public DNS: Get started', url: 'https://developers.google.com/speed/public-dns/docs/using'}
faq:
- {question: 'Is it safe to use a public DNS server?', answer: 'Cloudflare and Google are established providers, but your DNS provider can see which domains you look up. Choose a provider whose privacy policy you trust, and keep your router or ISP default if you are unsure.'}
- {question: 'How do I go back to the default DNS?', answer: 'Return to the same Edit screen, switch DNS server assignment from Manual to Automatic (DHCP), and save.'}
changelog:
- {date: '2026-12-20', note: Initial verified publication.}
---

The DNS server translates website names into IP addresses. If pages fail to load with "DNS_PROBE_FINISHED_NXDOMAIN" or similar errors, switching from your provider's default DNS to a public one often fixes it.

## 1. Open the DNS Settings

1. Open **Settings → Network & internet**.
2. Select **Wi-Fi** (or **Ethernet**) and open **Hardware properties** for your active connection.
3. Next to **DNS server assignment**, click **Edit**.

## 2. Enter the New DNS Servers

1. Change **Automatic (DHCP)** to **Manual**.
2. Turn on **IPv4**.
3. Enter the addresses:
   - **Cloudflare**: Preferred `1.1.1.1`, Alternate `1.0.0.1`
   - **Google**: Preferred `8.8.8.8`, Alternate `8.8.4.4`
4. Optionally set **Preferred DNS encryption** to **Encrypted only (DNS over HTTPS)** for these known servers.
5. Click **Save**.

## 3. Flush the DNS Cache and Test

Open **Terminal (Admin)** and run:

```powershell
ipconfig /flushdns
```

*Requires Administrator rights. Clears locally cached DNS records only.* Then reload the page that failed before.

## How to Undo the Change

Return to **DNS server assignment → Edit**, choose **Automatic (DHCP)**, and save. If your problem is not DNS-related, see [How to Fix "Connected, No Internet" Wi-Fi on Windows 11](/guides/windows/fix-wifi-no-internet-secured-windows-11/).

*If your device is managed by your employer or school, do not change DNS settings without permission.*
