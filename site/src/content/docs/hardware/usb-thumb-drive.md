---
title: USB thumb drive
description: Formats and handling for the read-only USB volume that holds the static wiki.
lastUpdated: 2025-03-01
sidebar:
  order: 2
---

The USB **thumb drive** holds the static website or wiki. The Pi serves whatever files are on that volume.

## Formats

- Supported: FAT16, FAT32, NTFS
- Not supported: exFAT

## Handling

- Media is mounted read-only.
- The thumb drive can be removed or inserted without shutting down, then the wiki can be reloaded.
- If a hot-swap remounts the volume under a different device name, keep using the same mount point in the Pi image.

## What to copy

Copy the built Starlight output, not the Markdown sources. After `npm run build` in `site/`, the files to copy are the contents of `site/dist/`:

- `index.html` and page folders
- `_astro/` hashed CSS and JavaScript
- `pagefind/` search index
- `favicon.svg` and other public files

Do not copy `node_modules/` or the `site/src/` Markdown tree onto the thumb drive.
