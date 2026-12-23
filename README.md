# KBitWiki
Wiki Hotspot
--------------

![KBitWiki](https://github.com/user-attachments/assets/eead6b7a-cba3-444f-ba35-43950e2fc92b)

- All media mounted read-only to minimize potential media corruption.
- Should be able to power off/on at will and remove/insert usb drive at will also.

- HotSpot - isolated (No internet or other connections)
  - WIFI SSID: KBitWiki
  - WIFI Passphrase: **********
- IP Address: 192.168.50.10
- dhcp range: 192.168.50.50 - 192.168.50.250
- Hostname: KBitWiki (KBitWiki.local on windows and android)

- Captive Portal is anabled, all legit domains route to hotspot ip address.
- USB drive formats supported: fat16, fat32, ntfs.
    -Not supported: exFat
- SSH is enabled.
- username: admin
- password: **********

- Hardware: PI Zero W v1.1 w/micro sd (raspios-bullseye)
  - 20000 mAh Portable Charger Power Bank
  - USB Thumb Drive - holds statc website/wiki
  - 3-D Printed-Lego compatable mounting

#### Initial Wiki is a static website made from the Wikis under this KabLabMakerSpace org
- However any static website can be put on the thumb drive and  will be served
#### Build steps can be found in the repository Wiki
![image](https://github.com/user-attachments/assets/fae4a1f3-412d-4302-aba2-0f23ac35184d)

## Offline docs site (Astro Starlight)

The `site/` directory is a self-contained [Astro Starlight](https://starlight.astro.build/) project. It builds a static wiki that can be copied onto the KBitWiki USB thumb drive and served with no internet connection.

Existing hardware files stay in place: this README, `LICENSE`, `.gitignore`, and `wiki-src/stack.scad`.

### Requirements

- Node.js 18 or newer (Node 22 is fine)
- npm

### Add Markdown pages

1. Create a `.md` or `.mdx` file under `site/src/content/docs/`.
2. Give it frontmatter with a `title` and a date:

```md
---
title: Radio check
description: Confirm the hotspot and wiki are reachable.
lastUpdated: 2026-12-21
---

Join the KBitWiki hotspot and open the wiki.
```

3. Optional `date` frontmatter is used when `lastUpdated` is omitted.
4. Place the file in `guides/`, `hardware/`, `reference/`, or `notes/` to land in that sidebar group.

Search recency uses `lastUpdated`, then `date`, then Git history. Newer pages receive a higher Pagefind `data-pagefind-weight` (from `2.0` today down to `1.0` after 730 days) so newer articles rank above older ones when keyword matches are similar.

### Build the static site

```bash
cd site
npm install
npm run build
```

Useful scripts:

| Command | Action |
| --- | --- |
| `npm run dev` | Local writing preview |
| `npm run build` | Production files in `site/dist/`, including the Pagefind index |
| `npm run preview` | Serve the production build locally |
| `npm run stage` | Copy `site/dist/` to `site/usb-staging/` |
| `npm run verify` | Check recency weights and that the build has no CDN references |

Pagefind search is produced during `npm run build`. The dev server is for writing pages.

The production build uses system fonts and local assets only. There are no Google Fonts, CDN scripts, or remote icon requests.

### Copy the site to the USB thumb drive

1. Build the site as above.
2. Optionally run `npm run stage` in `site/`.
3. Copy the **contents** of `site/dist/` (or `site/usb-staging/`) to the **root** of the thumb drive so `index.html` is at the top level.
4. Eject the drive, insert it into the Pi Zero W, join the KBitWiki hotspot, and open `http://192.168.50.10` or `http://kbitwiki.local`.

Supported USB formats remain FAT16, FAT32, and NTFS. exFAT is not supported.

Example copy after the drive is mounted:

```bash
# Linux
rsync -a --delete site/dist/ /media/$USER/KBITWIKI/

# macOS
rsync -a --delete site/dist/ /Volumes/KBITWIKI/
```

Rebuild and recopy after editing pages or changing `lastUpdated` / `date` values. Weights are written into the HTML at build time.
