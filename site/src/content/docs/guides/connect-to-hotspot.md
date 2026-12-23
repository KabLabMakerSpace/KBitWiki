---
title: Connect to the hotspot
description: Join the KBitWiki Wi-Fi network and open the offline wiki.
lastUpdated: 2026-12-22
sidebar:
  order: 1
---

The Pi Zero W broadcasts an isolated **hotspot**. There is no upstream internet and no route to other networks.

## Join Wi-Fi

1. Power the Pi from the portable charger and wait for the access point to appear.
2. Connect to SSID `KBitWiki`.
3. Open a browser. Captive-portal detection usually opens the wiki automatically.
4. If it does not, go to `http://192.168.50.10` or `http://kbitwiki.local`.

Windows and Android resolve the hostname as `KBitWiki.local`. DHCP clients receive addresses in `192.168.50.50`–`192.168.50.250`.

## What you can open

Any static website copied to the USB thumb drive is served. This repository builds a Starlight wiki into `site/dist/`. Search runs entirely in the browser against the Pagefind index on the thumb drive.

## If the page does not load

- Confirm the thumb drive is inserted. The Pi mounts USB media read-only.
- FAT16, FAT32, and NTFS are supported. exFAT is not supported.
- Power-cycle the Pi after swapping the thumb drive if the previous volume stays mounted.
