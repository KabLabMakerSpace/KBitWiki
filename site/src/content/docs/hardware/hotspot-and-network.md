---
title: Hotspot and network
description: Isolated KBitWiki Wi-Fi, addressing, and captive portal behavior.
lastUpdated: 2024-09-15
sidebar:
  order: 1
---

These notes describe the original KBitWiki **hotspot** image. The wiki content on the thumb drive can change without changing this network layout.

## Wireless network

- Isolated hotspot: no internet or other connections.
- WIFI SSID: `KBitWiki`
- Captive portal is enabled. Legitimate domain checks are routed to the hotspot address so phones open the wiki.

## Addressing

- IP address: `192.168.50.10`
- DHCP range: `192.168.50.50` – `192.168.50.250`
- Hostname: `KBitWiki` (`KBitWiki.local` on Windows and Android)

## Device

- Hardware: Raspberry Pi Zero W v1.1 with micro SD (Raspberry Pi OS Bullseye)
- Power: 20000 mAh portable charger
- All media is mounted read-only to reduce corruption
- The Pi can be powered off or on at will
- SSH is enabled for administration on the isolated network

Because the hotspot has no internet, the static site must include every font, script, icon, and search file it needs.
